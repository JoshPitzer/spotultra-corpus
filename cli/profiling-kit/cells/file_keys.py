from itertools import combinations, islice
from math import prod


def key_type(c):
    rule = file_rules()["key_types"]
    t = c["data_type"].lower()
    if c["type_class"] == rule["text_class"] or t == rule["date_type"]:
        return True
    if c["type_class"] != rule["number_class"] or t.startswith(tuple(rule["fraction_prefixes"])):
        return False
    m = re.match(rule["decimal_scale_pattern"], t)
    return not m or m.group(1) == rule["whole_scale"]


def verify_file_keys(engine, view, rows, candidates):
    rules = file_rules()
    batch_size = rules["key_types"]["checks_per_query"]
    candidates = iter(candidates)
    verified, checked = [], 0
    while batch := list(islice(candidates, batch_size)):
        aliases = [fill(rules["key_count_alias"], {"index": i}) for i in range(len(batch))]
        items = [
            fill(
                rules["key_count_item"],
                {"columns": rules["item_separator"].join(file_quote(engine, c) for c in key), "view": view, "index": i, "alias": aliases[i]},
            )
            for i, key in enumerate(batch)
        ]
        result = engine.query(fill(rules["key_count_query"], {"items": rules["item_separator"].join(items)}))[0]
        verified.extend(key for key, alias in zip(batch, aliases, strict=True) if int(result[alias]) == rows)
        checked += len(batch)
    return verified, checked


def composite_candidates(pool, width, rows, verified, declared):
    for group in combinations(pool, width):
        key = tuple(c["column_name"] for c in group)
        if frozenset(key) in declared:
            continue
        if all(c["distinct_exact"] and c["distinct_count"] is not None for c in group) and prod(c["distinct_count"] for c in group) < rows:
            continue
        if any(frozenset(subset) in verified for size in range(2, width) for subset in combinations(key, size)):
            continue
        yield key


def find_keys(engine, view, rows, columns, declared, opts, table=None):
    if not rows:
        return []
    rule = file_rules()["key_types"]
    eligible = [c for c in columns if key_type(c) and c["nulls"] == 0]
    singles = [
        c for c in eligible if c["distinct_count"] is not None and c["distinct_count"] >= rows * (1 if c["distinct_exact"] else rule["approx_key_share"])
    ]
    named = [c for c in singles if key_like(c["column_name"])]
    singles = named + [c for c in singles if c not in named][: rule["unnamed_single_keys"]]
    checks = [(c["column_name"],) for c in singles]
    nullable = {c["column_name"] for c in columns if c["nulls"]}
    supplied = {frozenset(d): tuple(d) for d in declared if d and nullable.isdisjoint(d)}
    checks.extend(key for key in supplied.values() if key not in checks)
    keys, _ = verify_file_keys(engine, view, rows, checks)
    verified = {frozenset(key) for key in keys}
    unique_singles = {key[0] for key in keys if len(key) == 1}
    independent = [c for c in eligible if c["column_name"] not in unique_singles and not (c["distinct_exact"] and c["distinct_count"] == 1)]
    ranked = sorted(independent, key=lambda c: (not key_like(c["column_name"]), -(c["distinct_count"] or 0)))
    pool = ranked[: max(0, opts["key_pair_columns"])]
    checked = 0
    for width in range(2, min(rule["max_key_width"], len(pool)) + 1):
        found, count = verify_file_keys(engine, view, rows, composite_candidates(pool, width, rows, verified, supplied))
        keys.extend(found)
        verified.update(frozenset(key) for key in found)
        checked += count
    if table is not None:
        table["key_search_note"] = message(
            "file_key_search",
            item=table["item"],
            rows=rows,
            width=rule["max_key_width"],
            checked=checked,
            pool=json.dumps([c["column_name"] for c in pool], ensure_ascii=False),
            outside=len(ranked) - len(pool),
        )
    return [{"columns": settings()["list_separator"].join(key)} for key in keys]
