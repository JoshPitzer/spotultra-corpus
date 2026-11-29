---
plane: Fabric
spotultra_id: "780"
operation_id: Monitoring_GetMirroringStatus
capability: mirroring/mirrored-catalog/mirroring-status
method: GET
path: /v1/workspaces/{workspaceId}/mirroredCatalogs/{mirroredCatalogId}/mirroringStatus
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 780 — Monitoring_GetMirroringStatus

## Use this when

- I want a quick health check of a mirrored catalog.
- I need to know whether catalog mirroring has failed and see the error.
- I want to know when the mirrored catalog last attempted a sync.
- I'm building monitoring that alerts when a mirrored catalog stops or fails.
