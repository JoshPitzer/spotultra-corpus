def save_state(engine, state, progress):
    put_json(engine, run_file(state["run_id"], "state"), state)
    return json.dumps(progress, separators=(",", ":"))


def reuse_stored(engine, req, adapter_runtime=None):
    held, skipped = stored_profile(engine, req["store"])
    if held is None:
        return skipped, None
    if not reusable_inventory(engine, req, held):
        return skipped, None
    proof = settings()["inventory_provenance"]
    head = {
        proof["field"]: held["stored"].get(proof["field"], proof["current"]),
        "run_id": req["run_id"],
        "request_file": request_file,
        "status": held["stored"]["status"],
        "route": settings()["source_route"],
    }
    if adapter_runtime is not None:
        head["adapter_runtime"] = adapter_runtime
    put_json(engine, run_file(req["run_id"], "result"), dict(head, **held, skipped=skipped))
    put_json(engine, run_file(req["run_id"], "next"), [])
    return skipped, json.dumps(head, separators=(",", ":"))


def queue_batch(engine, state, batch, known, present):
    run_id = state["run_id"]
    state["pending"] = [q["name"] for q in batch]
    put_json(engine, run_file(run_id, "next"), [pipeline_item(q) for q in batch])
    progress = status_doc(state, known, present)
    put_json(engine, run_file(run_id, "result"), dict(progress, request_file=request_file))
    return save_state(engine, state, progress)


def send_batch(engine, req, state, remaining, known, present):
    issues = state.setdefault("transport_errors", {})
    failures = []
    for pos, q in enumerate(remaining):
        reason = q.get("transport_error")
        if not reason:
            try:
                batch = cut_batch(remaining[pos:], req["budget"], state.get("retry_rows"))
            except OversizeQuestion as error:
                reason = str(error)
            else:
                if len(batch) < len(remaining) - pos:
                    state["multi_batch"] = True
                failures.extend(x for x in batch if x.get("transport_error"))
                batch = [x for x in batch if not x.get("transport_error")]
                break
        q["transport_error"] = reason
        failures.append(q)
    else:
        batch = []
    for q in failures:
        issues[q["name"]] = q["transport_error"]
        state["empty"].append(q["name"])
    state["asked"].extend(q["name"] for q in [*failures, *batch])
    return queue_batch(engine, state, batch, known, present)


def finish_source(engine, req, state, view, present, stage):
    state["stage"], state["pending"] = stage, []
    write_result(engine, req, state, view, present)
    put_json(engine, run_file(req["run_id"], "next"), [])
    return save_state(engine, state, status_doc(state, view["known"], present))


def affordable_split(q, reason, splits, req, view, state):
    trial = dict(req, _split_questions={**splits, q["name"]: reason})
    updated = make_plan(view["model"], view["setup"], trial)
    approved = state.get("approved_scan_bytes")
    if approved is not None and (updated["spent"] is None or updated["spent"] > approved):
        return False
    return all(
        old["strategy"] == new["strategy"] and new["top_parts"] >= old["top_parts"] for old, new in zip(view["plan"]["tables"], updated["tables"], strict=True)
    )


def source_step(engine, req, pipeline_round):
    setup = source_setup(req)
    check_store(req["store"])
    run_id, budget = req["run_id"], req["budget"]
    meta = metadata_questions(questions_for(setup["src"], budget, req["options"]))
    required = kit_data("answers")["catalog_questions"][setup["src"]["style"]]
    if not set(required) <= {q["kind"] for q in meta}:
        raise ValueError(message("no_catalog_questions"))
    state = read_json(engine, run_file(run_id, "state"))
    if state is None:
        skipped, reused = reuse_stored(engine, req) if budget["size_only"] and not req["refresh"] else ([], None)
        if reused is not None:
            return reused
        state = {"run_id": run_id, "stage": settings()["metadata_stage"], "asked": [], "pending": [], "empty": []}
        state["skipped"] = skipped
        return send_batch(engine, req, state, meta, meta, set())
    if state["stage"] == settings()["source_done_stage"]:
        put_json(engine, run_file(run_id, "next"), [])
        return json.dumps({"run_id": run_id, "stage": state["stage"]}, separators=(",", ":"))
    present = set(engine.list_files(answers_folder(run_id)))
    req["_split_questions"] = state.get("split_questions", {})
    asked, empty = set(state["asked"]), set(state["empty"])
    feedback = req.get("_batch_feedback")
    failed_copies = {name for name, _ in feedback[5]} if feedback is not None else set()
    present = {f for f in present if f.rsplit(".", 1)[0] not in failed_copies}
    view = None
    if state["stage"] == settings()["metadata_stage"]:
        known = meta
    else:
        view = run_view(engine, req, setup, meta, present, asked, empty)
        known = view["known"]
        if budget["size_only"] and state["stage"] == settings()["measure_stage"]:
            put_json(engine, run_file(run_id, "next"), [])
            write_result(engine, req, state, view, present)
            return json.dumps(status_doc(state, known, present), separators=(",", ":"))
    by_name = {q["name"]: q for q in known}
    if feedback is not None:
        pending = [by_name[name] for name in state["pending"]]
        completed, retry, errors = transport_feedback(state, pending, feedback, present)
        issues = state.setdefault("transport_errors", {})
        splits = state.setdefault("split_questions", {})
        for name, detail in errors.items():
            q = by_name[name]
            reason = rejected_question(q, detail)
            if q.get("splittable") and affordable_split(q, reason, splits, req, view, state):
                splits[name] = reason
            else:
                issues[name] = message("split_budget", detail=reason) if q.get("splittable") else reason
                empty.add(name)
        asked.difference_update(q["name"] for q in retry)
        state.update(asked=sorted(asked), empty=sorted(empty), pending=[q["name"] for q in completed])
        req["_split_questions"] = splits
        if retry or errors:
            view = None
    missing = [q for q in known if q["name"] in state["pending"] and answer_file(q) not in present]
    if missing and not pipeline_round:
        return queue_batch(engine, state, missing, known, present)
    if missing:
        empty.update(q["name"] for q in missing)
        state["empty"] = sorted(empty)
    state["pending"] = []
    more_meta = [q for q in meta if q["name"] not in asked]
    if more_meta:
        return send_batch(engine, req, state, more_meta, meta, present)
    if view is None or missing:
        view = run_view(engine, req, setup, meta, present, asked, empty)
    if state["stage"] in (settings()["metadata_stage"], settings()["planned_stage"]) and budget["size_only"]:
        state["approved_scan_bytes"] = view["plan"]["spent"]
        return finish_source(engine, req, state, view, present, settings()["planned_stage"])
    remaining = [q for q in sorted(view["plan"]["questions"] + view["tops"], key=lambda q: q["order"]) if q["name"] not in asked and not q["skip"]]
    if remaining:
        state["stage"] = settings()["measure_stage"]
        return send_batch(engine, req, state, remaining, view["known"], present)
    return finish_source(engine, req, state, view, present, settings()["source_done_stage"])
