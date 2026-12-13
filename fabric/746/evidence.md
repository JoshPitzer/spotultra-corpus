---
plane: Fabric
spotultra_id: "746"
operation_id: Connections_GetConnection
capability: connections/admin-connections/get
method: GET
path: /v1/admin/connections/{connectionId}
host: api.fabric.microsoft.com
is_write: false
document: evidence
---

# Fabric 746 — Connections_GetConnection

## Spec source

`tools/sources/authoring/connections/actions/admin-connections.json` — the operation located by `"x-spotultra-spotultra-id": "746"` on the Fabric plane.

## Upstream source

- Repository: https://github.com/microsoft/fabric-rest-api-specs.git
- Commit: `3f8600f9cbe3105b91015db31a6cd96915eeebd4`, committed 2026-11-10
- Location: `admin/swagger.json` paths["/connections/{connectionId}"].get
- https://github.com/microsoft/fabric-rest-api-specs/blob/3f8600f9cbe3105b91015db31a6cd96915eeebd4/admin/swagger.json

## Observed response

A successful Fabric admin response returned null for `credentialDetails`. The contract accepts null here and validates the credential fields when an object is present.
