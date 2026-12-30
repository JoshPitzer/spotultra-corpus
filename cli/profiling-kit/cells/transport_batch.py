class OversizeQuestion(ValueError):
    pass


def json_wire_size(value):
    return len(json.dumps(value, ensure_ascii=False, separators=(",", ":")).encode("utf-8"))


def lookup_size(array_bytes, count):
    return array_bytes + json_wire_size({"count": count, "value": []}) - 2


def question_problem(q, item_bytes, budget):
    limits = settings()["fabric_transport"]
    ceiling = budget.get("batch_max_bytes")
    output = lookup_size(item_bytes + 2, 1)
    checks = [(message("lookup_boundary"), output, limits["lookup_output_bytes"])]
    if ceiling is not None:
        checks.append((message("configured_boundary"), item_bytes + 2, ceiling))
    for boundary, size, limit in checks:
        if size > limit:
            return message("batch_limit", name=q["name"], object=q.get("object") or q["name"], kind=q["kind"], size=size, boundary=boundary, limit=limit)
    return None


def cut_batch(questions, budget, retry_rows=None):
    limits = settings()["fabric_transport"]
    ceiling, count = budget.get("batch_max_bytes"), budget["batch_max_questions"]
    if type(count) is not int or count < 1 or (ceiling is not None and (type(ceiling) is not int or ceiling < 1)):
        raise ValueError(message("invalid_batch_limit"))
    count = min(count, limits["lookup_rows"], retry_rows or limits["lookup_rows"])
    batch, size = [], 2
    for q in questions:
        if len(batch) == count:
            break
        item = pipeline_item(q)
        width = json_wire_size(item)
        reason = question_problem(q, width, budget)
        if reason:
            if not batch:
                raise OversizeQuestion(reason)
            break
        proposed = size + width + bool(batch)
        if (ceiling is not None and proposed > ceiling) or lookup_size(proposed, len(batch) + 1) > limits["lookup_output_bytes"]:
            break
        batch.append(q)
        size = proposed
    return batch


def with_measurements(problem, q):
    fields = q.get("expected") or q.get("columns")
    return message("batch_measure", problem=problem, metrics=", ".join(str(m) for m in fields)) if fields else problem


def fitted_queries(groups, render, table, kind, index, budget, forced, can_split=True):
    def fit(group, name):
        query = render(group)
        q = new_question(query, name, kind, object=table)
        item = pipeline_item(q)
        reason = forced.get(name) or question_problem(q, json_wire_size(item), budget)
        if reason and can_split and len(group) > 1:
            mid = len(group) // 2
            yield from fit(group[:mid], question_name("split_first", name=name))
            yield from fit(group[mid:], question_name("split_second", name=name))
        else:
            if reason:
                query["transport_error"] = with_measurements(reason, query)
            yield dict(query, name=name, splittable=can_split and len(group) > 1)

    for part, group in enumerate(groups, 1):
        yield from fit(group, question_name(kind, table=index, part=part))


def transport_feedback(state, pending, feedback, present):
    lookup, returned, lookup_error, each, each_error, copy_errors = feedback
    size_pattern = settings()["fabric_transport"]["size_error"]
    statuses = settings()["fabric_transport"]["activity_statuses"]
    if lookup == statuses["failed"]:
        if not re.search(size_pattern, lookup_error):
            raise ValueError(message("batch_activity_failed", detail=lookup_error))
        delivered, rejection = 0, lookup_error
    elif lookup == statuses["succeeded"] and 0 <= int(returned) <= len(pending):
        delivered, rejection = int(returned), None
    else:
        raise ValueError(message("batch_feedback"))
    if each == statuses["failed"]:
        if not re.search(size_pattern, each_error):
            raise ValueError(message("batch_activity_failed", detail=each_error))
        rejection = each_error
    elif each != statuses["succeeded"] and not (lookup == statuses["failed"] and each == statuses["skipped"]):
        raise ValueError(message("batch_feedback"))
    names = {q["name"] for q in pending[:delivered]}
    errors = {}
    for name, detail in copy_errors:
        if name not in names or not re.search(size_pattern, detail):
            raise ValueError(message("batch_activity_failed", detail=detail))
        errors[name] = message("copy_rejected", detail=detail, limit=settings()["fabric_transport"]["activity_payload_bytes"])
    completed, retry = [], []
    for i, q in enumerate(pending):
        if q["name"] in errors:
            continue
        if i >= delivered or (each == statuses["failed"] and answer_file(q) not in present):
            retry.append(q)
        else:
            completed.append(q)
    if retry:
        if len(pending) == 1:
            errors[pending[0]["name"]] = rejection or message("batch_feedback")
            retry.clear()
        else:
            count = max(1, len(pending) // 2) if rejection else max(1, delivered)
            state["retry_rows"] = min(state.get("retry_rows", count), count)
    return completed, retry, errors


def rejected_question(q, detail):
    detail = with_measurements(message("rejected_size", size=json_wire_size(pipeline_item(q)), detail=detail), q)
    return message("batch_rejected", name=q["name"], object=q.get("object") or q["name"], kind=q["kind"], detail=detail)
