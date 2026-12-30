def check_join(engine, j, views, coltypes):
    rule, text_class = file_rules()["join"], file_rules()["key_types"]["text_class"]
    fv, tv = views[j["from"]], views[j["to_keys"]]
    fc, tc = j["from_columns"], j["to_columns"]
    fq = [file_quote(engine, a) for a in fc]
    tq = [file_quote(engine, b) for b in tc]
    parts = {
        "from_view": fv,
        "to_view": tv,
        "target_columns": rule["list"].join(tq),
        "parent_blank": rule["or"].join(
            fill(rule["blank_text_key" if file_type_class(coltypes[j["to"]][name]) == text_class else "blank_key"], {"column": ref})
            for name, ref in zip(tc, tq, strict=True)
        ),
        "on": rule["and"].join(fill(rule["on_item"], {"from_column": a, "index": i}) for i, a in enumerate(fq)),
        "not_null": rule["and"].join(fill(rule["not_null_item"], {"from_column": a}) for a in fq),
        "not_null_plain": rule["and"].join(fill(rule["not_null_plain_item"], {"from_column": a}) for a in fq),
        "to_keys": rule["list"].join(fill(rule["to_key_item"], {"to_column": b, "index": i}) for i, b in enumerate(tq)),
        "from_keys": rule["list"].join(fill(rule["from_key_item"], {"from_column": a, "index": i}) for i, a in enumerate(fq)),
        "key_match": rule["and"].join(fill(rule["key_match_item"], {"index": i}) for i in range(len(fc))),
    }
    r = engine.query(fill(rule["query"], parts))[0]
    with_key, matched = int(r["with_key"]), int(r["matched"])
    f_keys, t_keys, fkm = int(r["f_keys"]), int(r["t_keys"]), int(r["f_keys_matched"])
    mism = any(file_type_class(coltypes[j["from"]].get(a, "")) != file_type_class(coltypes[j["to"]].get(b, "")) for a, b in zip(fc, tc, strict=True))
    sep = settings()["list_separator"]
    return {
        "from_source": j["from"],
        "from_columns": sep.join(fc),
        "to_source": j["to"],
        "to_columns": sep.join(tc),
        "single_column": len(fc) == len(tc) == 1,
        "origin": j["origin"],
        "outcome": settings()["relationships"]["outcomes"]["checked"],
        "from_rows_with_key": with_key,
        "matched_rows": matched,
        "from_distinct_keys": f_keys,
        "to_distinct_keys": t_keys,
        "to_duplicate_keys": int(r["duplicate_keys"]),
        "parent_key_verified": j.get("parent_full") is True and t_keys > 0 and int(r["duplicate_keys"]) == 0 and int(r["blank_keys"]) == 0,
        "to_keys_referenced": fkm,
        "type_mismatch": mism,
        "note": j.get("note"),
    }


def planned_joins(req):
    return [
        {
            "from": safe_name(j["from"]),
            "to": safe_name(j["to"]),
            "from_columns": list(j["from_columns"]),
            "to_columns": list(j.get("to_columns") or j["from_columns"]),
            "origin": j.get("origin") or settings()["relationships"]["origins"]["requested"],
            "note": j.get("note"),
        }
        for j in req["joins"]
    ]


def failed_join(jj, note, outcome):
    sep = settings()["list_separator"]
    return {
        "from_source": jj["from"],
        "to_source": jj["to"],
        "from_columns": sep.join(jj["from_columns"]),
        "to_columns": sep.join(jj["to_columns"]),
        "single_column": len(jj["from_columns"]) == len(jj["to_columns"]) == 1,
        "origin": jj["origin"],
        "outcome": settings()["relationships"]["outcomes"][outcome],
        "note": note,
    }


def run_joins(engine, req, tables, found):
    ok = {t["source"] for t in tables if t["status"] == settings()["statuses"]["ok"]}
    joins = []
    for jj in planned_joins(req):
        if jj["from"] not in ok or jj["to"] not in ok:
            joins.append(failed_join(jj, message("join_side_failed"), "skipped"))
            continue
        jj["to_keys"] = jj["to"] + file_rules()["keys_view_suffix"]
        jj["parent_full"] = found["keys_full"].get(jj["to"], False)
        if not jj["parent_full"]:
            joins.append(failed_join(jj, message("target_sampled"), "skipped"))
            continue
        try:
            joins.append(check_join(engine, jj, found["views"], found["coltypes"]))
        except Exception as e:
            joins.append(failed_join(jj, message("join_failed", error=error_text(e)), "failed"))
    return joins


def joined_sources(req):
    named = {safe_name(j[side]) for j in req["joins"] for side in ("from", "to")}
    req["sources"] = [s for s in req["sources"] if s["name"] in named]
