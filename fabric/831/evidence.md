---
plane: Fabric
spotultra_id: "831"
operation_id: DataCollection_Enable
capability: monitoring/monitoring/enable-data-collection
method: POST
path: /v1/workspaces/{workspaceId}/monitoringItems/{monitoringId}/enableDataCollection
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 831 — DataCollection_Enable

## Spec source

`tools/sources/authoring/monitoring/actions/monitoring.json` — the operation located by `"x-spotultra-spotultra-id": "831"` on the Fabric plane.

## Upstream source

- Repository: https://github.com/microsoft/fabric-rest-api-specs.git
- Commit: `3f8600f9cbe3105b91015db31a6cd96915eeebd4`, committed 2026-11-10
- Location: `monitoring/swagger.json` paths["/workspaces/{workspaceId}/monitoringItems/{monitoringId}/enableDataCollection"].post
- https://github.com/microsoft/fabric-rest-api-specs/blob/3f8600f9cbe3105b91015db31a6cd96915eeebd4/monitoring/swagger.json

## Service behaviour

On 2026-12-23 (UTC), in a development tenant, enabling an item whose definition had no data collection settings was refused with HTTP 422 `WSMDataCollectionNotConfigured`.
