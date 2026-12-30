def reusable_inventory(req, held):
    proof = settings()["inventory_provenance"]
    if "protocol_signature" in req["store"]:
        return held["stored"].get(proof["field"]) == proof["opaque"] and all(row["source"] == row["object_name"] for row in held["tables"])
    for row in held.get("tables", []):
        if row.get("object_name") is None or row["source"] != object_key(row.get("schema_name"), row["object_name"]):
            return False
    return held["stored"].get(proof["field"]) == proof["current"]
