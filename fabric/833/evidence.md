---
plane: Fabric
spotultra_id: "833"
operation_id: Items_UpdateMonitoringDefinition
capability: monitoring/monitoring/update-definition
method: POST
path: /v1/workspaces/{workspaceId}/monitoringItems/{monitoringId}/updateDefinition
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 833 — Items_UpdateMonitoringDefinition

## Spec source

`tools/sources/authoring/monitoring/actions/monitoring.json` — the operation located by `"x-spotultra-spotultra-id": "833"` on the Fabric plane.

## Upstream source

- Repository: https://github.com/microsoft/fabric-rest-api-specs.git
- Commit: `3f8600f9cbe3105b91015db31a6cd96915eeebd4`, committed 2026-11-10
- Location: `monitoring/swagger.json` paths["/workspaces/{workspaceId}/monitoringItems/{monitoringId}/updateDefinition"].post
- https://github.com/microsoft/fabric-rest-api-specs/blob/3f8600f9cbe3105b91015db31a6cd96915eeebd4/monitoring/swagger.json

## Service behaviour

On 2026-12-23 (UTC), in a development tenant, updates that changed or left out the Eventhouse mode, named another parent, or disabled or left out an enabled Operations Agent were refused with HTTP 400 `WSMDefinitionImmutableProperty`.
