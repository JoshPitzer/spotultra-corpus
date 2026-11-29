---
plane: Fabric
spotultra_id: "781"
operation_id: Monitoring_ListTablesMirroringStatus
capability: mirroring/mirrored-catalog/tables-mirroring-status
method: GET
path: /v1/workspaces/{workspaceId}/mirroredCatalogs/{mirroredCatalogId}/tablesMirroringStatus
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 781 — Monitoring_ListTablesMirroringStatus

## Use this when

- I want to see which tables in a mirrored catalog are failing.
- I need the last sync and last shortcut update time for each mirrored table.
- I want to confirm a newly added source table is now being mirrored.
- I'm building a per-table health report for a mirrored catalog.
