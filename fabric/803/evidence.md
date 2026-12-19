---
plane: Fabric
spotultra_id: "803"
operation_id: Items_UpdateMonitoring
capability: monitoring/monitoring/update
method: PATCH
path: /v1/workspaces/{workspaceId}/monitoringItems/{monitoringId}
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 803 — Items_UpdateMonitoring

## Spec source

`tools/sources/authoring/monitoring/actions/monitoring.json` — the operation located by `"x-spotultra-spotultra-id": "803"` on the Fabric plane.

## Upstream source

- Repository: https://github.com/microsoft/fabric-rest-api-specs.git
- Commit: `3f8600f9cbe3105b91015db31a6cd96915eeebd4`, committed 2026-11-10
- Location: `monitoring/swagger.json` paths["/workspaces/{workspaceId}/monitoringItems/{monitoringId}"].patch
- https://github.com/microsoft/fabric-rest-api-specs/blob/3f8600f9cbe3105b91015db31a6cd96915eeebd4/monitoring/swagger.json

## Service behaviour

The upstream spec marks every request member optional and states no rule that a request must send
one. This operation itself was not sent an empty body. On 2026-12-17 (UTC), in a development
tenant, the AppBackend, DataBuildToolJob and EventSchemaSet updates (Fabric 151, 194 and 275),
which take the same optional `displayName` and `description`, were each sent with an empty body,
and each answered 400 with error code `InvalidInput` and the detail `InvalidParameter`:
`UpdateArtifactRequest should have at least one valid field to update`. That detail names Fabric's
shared item update request rather than one item type, so the spec copy gives `monitoring.UpdateMonitoringRequest`
`minProperties: 1` too, and the contract's body root carries `min_properties: 1`: a request must
send at least one of `displayName` and `description`.
