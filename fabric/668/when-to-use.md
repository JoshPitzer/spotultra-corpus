---
plane: Fabric
spotultra_id: "668"
operation_id: RestorePoints_ListRestorePoints
capability: warehouse/restore-points/list
method: GET
path: /v1/workspaces/{workspaceId}/warehouses/{warehouseId}/restorePoints
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 668 — RestorePoints_ListRestorePoints

## Use this when

- You want to see every restore point available for a warehouse before deciding whether to restore it.
- You need to check when the most recent system-created restore point for a warehouse was taken.
- You want to find a specific user-defined restore point by its name or description before referencing it.
- You need to confirm who created a particular restore point.
- You're auditing how many restore points a warehouse currently has, and whether any are close to expiring under the retention policy.
- You want to distinguish which restore points are system-created versus user-defined for a warehouse.
