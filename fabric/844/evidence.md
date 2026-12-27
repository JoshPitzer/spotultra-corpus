---
plane: Fabric
spotultra_id: "844"
operation_id: Items_CreateShare
capability: shares/share/create
method: POST
path: /v1/workspaces/{workspaceId}/shares
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 844 — Items_CreateShare

## Spec source

`tools/sources/authoring/shares/actions/share.json` — the operation located by `"x-spotultra-spotultra-id": "844"` on the Fabric plane.

## Upstream source

- Repository: https://github.com/microsoft/fabric-rest-api-specs.git
- Commit: `3f8600f9cbe3105b91015db31a6cd96915eeebd4`, committed 2026-11-10
- Location: `share/swagger.json` paths["/workspaces/{workspaceId}/shares"].post
- https://github.com/microsoft/fabric-rest-api-specs/blob/3f8600f9cbe3105b91015db31a6cd96915eeebd4/share/swagger.json

## Service behaviour

On 2026-12-23 and 2026-12-24 (UTC), in a development tenant, creates with a definition that had no asset or no recipient were refused with `VALIDATION_ERROR`, naming what was missing. Creates without a definition succeeded.
