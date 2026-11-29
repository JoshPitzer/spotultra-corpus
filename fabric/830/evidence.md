---
plane: Fabric
spotultra_id: "830"
operation_id: DataCollection_Disable
capability: monitoring/monitoring/disable-data-collection
method: POST
path: /v1/workspaces/{workspaceId}/monitoringItems/{monitoringId}/disableDataCollection
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 830 — DataCollection_Disable

## Spec source

`tools/sources/authoring/monitoring/actions/monitoring.json` — the operation located by `"x-spotultra-spotultra-id": "830"` on the Fabric plane.

## Upstream source

- Repository: https://github.com/microsoft/fabric-rest-api-specs.git
- Commit: `3f8600f9cbe3105b91015db31a6cd96915eeebd4`, committed 2026-11-10
- Location: `monitoring/swagger.json` paths["/workspaces/{workspaceId}/monitoringItems/{monitoringId}/disableDataCollection"].post
- https://github.com/microsoft/fabric-rest-api-specs/blob/3f8600f9cbe3105b91015db31a6cd96915eeebd4/monitoring/swagger.json
