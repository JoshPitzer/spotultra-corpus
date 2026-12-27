---
plane: Fabric
spotultra_id: "905"
operation_id: Assets_Bulk_Add_(beta)
capability: shares/share/bulk-add
method: POST
path: /v1/workspaces/{workspaceId}/shares/{shareId}/assets/bulkAdd?beta=true
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 905 — Assets_Bulk_Add_(beta)

## Spec source

`tools/sources/authoring/shares/actions/share.json` — the operation located by `"x-spotultra-spotultra-id": "905"` on the Fabric plane.

## Upstream source

- Repository: https://github.com/microsoft/fabric-rest-api-specs.git
- Commit: `f9be01fed991e2cb7d96f003dbd0ca09efaf870a`, committed 2026-12-08
- Location: `share/swagger.json` paths["/workspaces/{workspaceId}/shares/{shareId}/assets/bulkAdd?beta=true"].post
- https://github.com/microsoft/fabric-rest-api-specs/blob/f9be01fed991e2cb7d96f003dbd0ca09efaf870a/share/swagger.json

## Service behaviour

On 2026-12-23 and 2026-12-24 (UTC), in a development tenant, a lakehouse, an ontology, an eventhouse, a warehouse, a KQL database and a mirrored database were each added without `shareAs`. With `shareAs` left out, each was stored as `MirroredOneLake`. `Self` was refused for a lakehouse and an eventhouse with 400 `ShareValidationErrorCode`, and accepted for an ontology.
