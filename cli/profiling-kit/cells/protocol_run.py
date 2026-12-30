import hashlib


class ProtocolCountOverflow(ValueError):
    pass


class ProtocolInventoryLimit(ValueError):
    pass


def protocol_signature(document):
    return hashlib.sha256(json.dumps(document, sort_keys=True, ensure_ascii=False).encode()).hexdigest()


def protocol_count_requested(item, req):
    return item["countable"] and (req["source"]["resolved"]["count"]["kind"] != "measured" or req["budget"]["exact_row_count"])


def protocol_result(engine, req, state, stage, status):
    tables, columns = [], []
    src = req["source"]["resolved"]
    statuses, planned_stage = settings()["statuses"], settings()["planned_stage"]
    declared = kit_data("answers")["read_labels"]["declared"]
    for item in state["objects"].values():
        identity = item["id"]
        supported = item["countable"]
        kind = src["count"]["kind"] if supported else "unavailable"
        if supported and not protocol_count_requested(item, req):
            kind = "disabled"
        tables.append(
            {
                "source": identity,
                "item": identity,
                "object_name": identity,
                "format": src["style"],
                "status": statuses["skipped"] if item.get("transport_error") else statuses["planned"] if stage == planned_stage else statuses["ok"],
                "location": req["source"]["name"],
                "rows_total": item.get("count"),
                "strategy": kind,
                "sampled": False,
                "plan_note": item.get("transport_error") or src["projection"],
                "size_method": src["style"],
            }
        )
        for ordinal, (name, typ) in enumerate(item["fields"].items(), 1):
            columns.append({"source": identity, "ordinal": ordinal, "column_name": name, "data_type": typ, "measure_source": declared})
    rows = {"tables": tables, "columns": columns, "keys": [], "relationships": [], "values": []}
    head = {
        "run_id": req["run_id"],
        "stage": stage,
        "status": status,
        **batch_progress(state),
        "route": settings()["source_route"],
        "request_file": request_file,
        "questions": {"answered": state["answered"]},
        "measure_pass": {
            "by_kind": {"row_count": sum(1 for o in state["objects"].values() if protocol_count_requested(o, req) and not o.get("transport_error"))}
        },
    }
    if issues := {o["id"]: o["transport_error"] for o in state["objects"].values() if o.get("transport_error")}:
        head["transport_errors"] = issues
    if "adapter_runtime" in state:
        head["adapter_runtime"] = state["adapter_runtime"]
    if stage == planned_stage:
        head["protocol_plan"] = {"access": src["access"], "inventory_bytes": state["bytes"]}
        head["protocol_plan"]["method"] = src.get("methods", {}).get("row_count", "GET")
    if state.get("error"):
        head["protocol_error"] = state["error"]

    def report(content):
        return put_json(engine, run_file(req["run_id"], "result"), dict(head, **content))

    if stage == settings()["source_done_stage"]:
        proof = settings()["inventory_provenance"]
        provenance = {"protocol_signature": req["store"]["protocol_signature"]}
        if "adapter_runtime" in state:
            provenance["adapter_runtime"] = state["adapter_runtime"]
        if state["plan_ready"]:
            provenance[proof["field"]] = proof["opaque"]
            head.update(provenance)
        store_profile(engine, req["store"], rows, status, report, provenance)
    else:
        report(rows)
    put_json(engine, run_file(req["run_id"], "next"), [])
    put_json(engine, run_file(req["run_id"], "state"), state)
    return json.dumps(head)


def protocol_partial(engine, req, state, reason="protocol_incomplete", **fields):
    state.update(stage=settings()["source_done_stage"], error=message(reason, **fields), pending=[])
    return protocol_result(engine, req, state, state["stage"], settings()["statuses"]["partial"])


def protocol_question(req, kind, pos, identity, target):
    answer = "parquet" if req["source"]["resolved"]["sink"] == "parquet" else "text"
    payload = {"wire_fields": target} if "binding_phase" in target else target
    return new_question(dict(payload, answer=answer), question_name("protocol", kind=kind, position=pos), kind, object=identity)


def protocol_queue(engine, req, state, kind, specs):
    questions = [
        protocol_question(req, kind, state["objects"][identity]["question_pos"] if kind == "row_count" else pos, identity, target)
        for pos, (identity, target) in enumerate(specs, state["answered"])
    ]
    try:
        batch = cut_batch(questions, req["budget"], state.get("retry_rows"))
    except OversizeQuestion as error:
        return protocol_partial(engine, req, state, "batch_partial", detail=str(error))
    if len(batch) < len(questions):
        state["multi_batch"] = True
    state["pending"] = batch
    put_json(engine, run_file(req["run_id"], "next"), [pipeline_item(q) for q in batch])
    head = {"run_id": req["run_id"], "request_file": request_file, "stage": state["stage"], "questions": {"answered": state["answered"]}}
    head.update(batch_progress(state))
    if "adapter_runtime" in state:
        head["adapter_runtime"] = state["adapter_runtime"]
    put_json(engine, run_file(req["run_id"], "result"), head)
    put_json(engine, run_file(req["run_id"], "state"), state)
    return json.dumps(head)


def protocol_absorb(engine, req, state, src, adapter, q):
    rel = answer_path(req["run_id"], q)
    raw = engine.protocol_bytes(rel) if adapter else engine.protocol_reply(rel)
    if isinstance(raw, str):
        raw = raw.encode()
    if not isinstance(raw, bytes):
        raise ValueError(message("protocol_reply_invalid"))
    state["bytes"] += len(raw)
    if q["kind"] == "inventory":
        objects, cursor = protocol_inventory(raw, src, adapter)
        for obj in objects:
            protocol_object(obj)
            if obj["id"] in state["objects"]:
                raise ValueError(message("protocol_duplicate_object"))
            if len(state["objects"]) >= req["budget"]["max_inventory_objects"]:
                raise ProtocolInventoryLimit
            state["objects"][obj["id"]] = obj
        if cursor is None:
            state["stage"] = settings()["planned_stage"]
        else:
            protocol_text(cursor)
            if cursor in state["cursors"]:
                raise ValueError(message("protocol_page_limit"))
            state["cursors"].append(cursor)
    else:
        count = adapter.count(src["options"], raw) if adapter else protocol_select(json.loads(raw, object_pairs_hook=protocol_members), src["count"]["value"])
        if type(count) is not int or count < 0:
            raise ValueError(message("protocol_count"))
        if count.bit_length() > 63:
            raise ProtocolCountOverflow(message("protocol_store_count"))
        state["objects"][q["object"]]["count"] = count
    state["answered"] += 1


def protocol_step(engine, req, pipeline_round):
    rid, src = req["run_id"], req["source"]["resolved"]
    adapter, observed = protocol_adapter(src)
    check_store(req["store"])
    limit = req["budget"]["max_inventory_objects"]
    if type(limit) is not int or limit < 1:
        raise ValueError(message("invalid_inventory_limit"))
    req["store"]["protocol_signature"] = protocol_signature([src, req["store"]["details"], req["store"]["contents"], req["budget"]["exact_row_count"], limit])
    limits = {key: value for key, value in req["budget"].items() if key not in ("size_only", "sample_rows")}
    signature = protocol_signature([req["source"], req["store"], req["lakehouse"], limits, req["options"], req["joins"]])
    state = read_json(engine, run_file(rid, "state"))
    if state is None:
        if not req["budget"]["size_only"]:
            raise ValueError(message("protocol_plan_required"))
        if not req["refresh"]:
            _, reused = reuse_stored(engine, req, observed)
            if reused is not None:
                return reused
        state = {
            "signature": signature,
            "plan_ready": False,
            "objects": {},
            "cursors": [],
            "answered": 0,
            "bytes": 0,
            "pending": [],
            "stage": settings()["metadata_stage"],
        }
    if observed:
        state["adapter_runtime"] = observed
    if state["signature"] != signature or (not req["budget"]["size_only"] and not state["plan_ready"]):
        raise ValueError(message("protocol_plan_required"))
    if state["stage"] == settings()["source_done_stage"]:
        return json.dumps({"run_id": rid, "stage": state["stage"]})
    if state["pending"]:
        if not pipeline_round:
            present = set(engine.list_files(answers_folder(rid)))
            outstanding = [q for q in state["pending"] if answer_file(q) not in present]
            if len(outstanding) == len(state["pending"]):
                put_json(engine, run_file(rid, "next"), [pipeline_item(q) for q in outstanding])
                return json.dumps({"run_id": rid, "stage": state["stage"]})
            state["pending"] = [q for q in state["pending"] if answer_file(q) in present]
        if feedback := req.get("_batch_feedback"):
            pending = state["pending"]
            present = set(engine.list_files(answers_folder(rid))) if feedback[3] == settings()["fabric_transport"]["activity_statuses"]["failed"] else set()
            completed, _, errors = transport_feedback(state, pending, feedback, present)
            for q in pending:
                if q["name"] not in errors:
                    continue
                detail = rejected_question(q, errors[q["name"]])
                if q["kind"] == "inventory":
                    return protocol_partial(engine, req, state, "batch_partial", detail=detail)
                state["objects"][q["object"]]["transport_error"] = detail
                state["answered"] += 1
            state["pending"] = completed
        for q in state["pending"]:
            try:
                protocol_absorb(engine, req, state, src, adapter, q)
            except ProtocolInventoryLimit:
                return protocol_partial(engine, req, state, "protocol_object_limit", limit=limit)
            except ProtocolCountOverflow:
                return protocol_partial(engine, req, state, "protocol_store_count")
            except Exception as error:
                facts = state["objects"]
                return protocol_partial(
                    engine,
                    req,
                    state,
                    "protocol_reply_failed",
                    source=req["source"]["name"],
                    reply=q["name"],
                    object=q["object"] or req["source"]["name"],
                    error=type(error).__name__,
                    objects=len(facts),
                    counts=sum("count" in obj for obj in facts.values()),
                )
        state["pending"] = []
    if state["stage"] == settings()["metadata_stage"]:
        cursor = state["cursors"][-1] if state["cursors"] else None
        try:
            target = protocol_target(req, adapter, "inventory", cursor=cursor)
        except (LookupError, TypeError, ValueError, RecursionError):
            if cursor is None:
                raise
            return protocol_partial(engine, req, state, "protocol_continuation_incomplete")
        return protocol_queue(engine, req, state, "inventory", [(None, target)])
    if req["budget"]["size_only"]:
        if not state["plan_ready"]:
            candidates = (obj for obj in state["objects"].values() if protocol_count_requested(obj, req))
            for pos, obj in enumerate(candidates, state["answered"]):
                try:
                    target = protocol_target(req, adapter, "row_count", identity=obj["id"])
                except ProtocolRequestSize as error:
                    obj["transport_error"] = message("batch_rejected", name="row_count", object=obj["id"], kind="row_count", detail=str(error))
                    continue
                except (LookupError, TypeError, ValueError, RecursionError):
                    return protocol_partial(engine, req, state)
                try:
                    cut_batch([protocol_question(req, "row_count", pos, obj["id"], target)], req["budget"])
                except OversizeQuestion as error:
                    obj["transport_error"] = str(error)
                    continue
                obj["question_pos"] = pos
                obj["approved_target"] = target
        issues = [o["transport_error"] for o in state["objects"].values() if o.get("transport_error")]
        if issues and not any("approved_target" in o for o in state["objects"].values()):
            return protocol_partial(engine, req, state, "batch_partial", detail=join_notes(*issues))
        state["plan_ready"] = True
        return protocol_result(engine, req, state, settings()["planned_stage"], settings()["statuses"]["planned"])
    counts = [
        (o["id"], o["approved_target"])
        for o in state["objects"].values()
        if protocol_count_requested(o, req) and "count" not in o and not o.get("transport_error")
    ]
    if counts:
        state["stage"] = settings()["measure_stage"]
        return protocol_queue(engine, req, state, "row_count", counts)
    state["stage"] = settings()["source_done_stage"]
    statuses = settings()["statuses"]
    status = statuses["partial"] if any(o.get("transport_error") for o in state["objects"].values()) else statuses["ok"]
    return protocol_result(engine, req, state, state["stage"], status)
