def row_limit(budget, table, strategy):
    size = budget["sample_rows"]
    if strategy in ("sample", "capped") and (type(size) is not int or size <= 0):
        raise ValueError(message("invalid_sample_rows"))
    if strategy == "sample":
        if type(budget["sample_seed"]) is not int:
            raise ValueError(message("invalid_sample_seed"))
        known = table.get("row_count")
        if known is not None and known > 0:
            return min(size, known)
    return size


def available_bytes(budget, spent):
    return min(budget["max_scan_bytes_per_source"], budget["max_scan_bytes_total"] - spent)


def over_budget(size, spent, budget, note):
    if size > budget["max_scan_bytes_per_source"]:
        return message("over_source", note=note, cap=fmt_bytes(budget["max_scan_bytes_per_source"]))
    if spent + size > budget["max_scan_bytes_total"]:
        return message("over_run", note=note, cap=fmt_bytes(budget["max_scan_bytes_total"]))
    return None
