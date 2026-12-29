def pick_files(files, fraction):
    k = max(1, min(len(files), ceil_count(len(files), fraction)))
    step = len(files) / k
    return [files[int(i * step)] for i in range(k)]


def parse_memory(text):
    rule = file_rules()["memory_units"]
    if text is None:
        return None
    m = re.match(rule["pattern"], str(text))
    if not m:
        return None
    unit = (m.group(2) or rule["default_unit"]).lower()
    if unit not in rule["units"]:
        return None
    return int(float(m.group(1)) * rule["units"][unit])


def plan_source(s, size, budget, spent, memory):
    source_cap = budget["max_scan_bytes_per_source"]
    remaining = budget["max_scan_bytes_total"] - spent
    plan = file_read_plan(s, size, budget, min(source_cap, remaining))
    enabled = budget.get("limit_scan_by_memory", False)
    if type(enabled) is not bool:
        raise ValueError(message("invalid_memory_switch"))
    if not enabled:
        return plan
    share = budget.get("memory_share")
    if type(share) not in (int, float) or not 0 < share <= 1:
        raise ValueError(message("invalid_memory_share"))
    if not memory:
        plan["note"] = join_notes(plan["note"], message("memory_unknown"))
        return plan

    memory_limit = int(memory * share)
    cost = plan["est_scan_bytes"]
    if plan["strategy"] == settings()["strategies"]["skip"] or cost is None or cost <= memory_limit:
        return plan
    limited = file_read_plan(s, size, budget, min(source_cap, remaining, memory_limit), explain_budget=False)
    limited["note"] = message(
        "memory_replanned",
        requested=message("memory_requested_full" if plan["strategy"] == settings()["strategies"]["full"] else "memory_requested_preview"),
        cost=fmt_bytes(cost),
        source_cap=fmt_bytes(source_cap),
        remaining=fmt_bytes(remaining),
        percent=share * settings()["percent"],
        memory=fmt_bytes(memory),
        cap=fmt_bytes(memory_limit),
        proposed=limited["note"],
    )
    return limited


def file_read_plan(s, size, budget, available, *, explain_budget=True):
    b, files = size.get("bytes"), size.get("files")
    strategies = settings()["strategies"]
    modes = settings()["file_modes"]
    mode = s.get("mode", modes["default"])
    if mode not in modes.values():
        raise ValueError(message("invalid_file_mode"))
    source_rows = s.get("max_rows")
    if "max_rows" in s and (type(source_rows) is not int or source_rows < 1):
        raise ValueError(message("invalid_file_rows"))
    explicit_preview = mode == modes["preview"] or source_rows is not None or s.get("sample_fraction") is not None
    if mode == modes["full"] and explicit_preview:
        raise ValueError(message("conflicting_file_mode"))
    full = b is not None and b <= available and (mode == modes["full"] or b <= budget["full_scan_max_bytes"]) and not explicit_preview
    plan = {
        "strategy": strategies["full"],
        "est_scan_bytes": b,
        "file_fraction": None,
        "max_rows": None,
        "size_bytes": b,
        "row_fraction": s.get("sample_fraction"),
        "note": None,
    }
    if full:
        plan["note"] = message("full", size=fmt_bytes(b))
        return plan

    cap = source_rows if source_rows is not None else row_limit(budget, {}, "capped")
    plan["max_rows"] = cap
    provenance = message("source_row_limit" if source_rows is not None else "catalog_row_limit", rows=cap)
    conflict = None
    if explain_budget and (mode == modes["full"] or (b is not None and b > available and not explicit_preview)):
        conflict = message("file_full_budget", size=fmt_bytes(b), available=fmt_bytes(available))
    if b is None:
        plan.update(strategy=strategies["skip"], note=message("unsized_file", rows=cap))
    elif files and files > 1 and b > min(budget["full_scan_max_bytes"], available):
        target = min(budget["sample_target_bytes"], available)
        k = max(1, min(ceil_count(files, target / b), max(0, available) * files // b))
        plan.update(strategy=strategies["file_sample"], est_scan_bytes=(b * k + files - 1) // files, file_fraction=k / files)
        plan["note"] = message("file_sample", files=files, k=k, est=fmt_bytes(plan["est_scan_bytes"]), rows=cap)
    else:
        plan.update(strategy=strategies["capped"], note=message("row_sample", size=fmt_bytes(b), rows=cap))

    cost = plan["est_scan_bytes"]
    if cost is not None and cost > available:
        plan.update(strategy=strategies["skip"], note=message("file_over_available", cost=fmt_bytes(cost), available=fmt_bytes(available)))
    plan["note"] = " ".join(part for part in (conflict, plan["note"], provenance) if part)
    return plan
