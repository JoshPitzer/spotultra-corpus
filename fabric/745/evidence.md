---
plane: Fabric
spotultra_id: "745"
operation_id: Connections_ListConnections
capability: connections/admin-connections/list
method: GET
path: /v1/admin/connections
host: api.fabric.microsoft.com
is_write: false
document: evidence
---

# Fabric 745 — Connections_ListConnections

## Spec source

`tools/sources/authoring/connections/actions/admin-connections.json` — the operation located by `"x-spotultra-spotultra-id": "745"` on the Fabric plane.

## Upstream source

- Repository: https://github.com/microsoft/fabric-rest-api-specs.git
- Commit: `3f8600f9cbe3105b91015db31a6cd96915eeebd4`, committed 2026-11-10
- Location: `admin/swagger.json` paths["/connections"].get
- https://github.com/microsoft/fabric-rest-api-specs/blob/3f8600f9cbe3105b91015db31a6cd96915eeebd4/admin/swagger.json

## Observed response

A successful Fabric admin response returned null for `value[].credentialDetails`. The contract accepts null here and validates the credential fields when an object is present.
