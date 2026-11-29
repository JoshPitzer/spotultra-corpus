---
plane: Fabric
spotultra_id: "653"
operation_id: Items_CreateWarehouseSnapshot
capability: warehouse/warehouse-snapshot/create
method: POST
path: /v1/workspaces/{workspaceId}/warehouseSnapshots
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 653 — Items_CreateWarehouseSnapshot

## Use this when

- You want to capture a point-in-time snapshot of a warehouse's current state.
- You need a snapshot representing how a warehouse looked at a specific past date and time.
- You're preparing a stable, unchanging view of a warehouse for reporting or auditing purposes.
- You want to preserve a warehouse's data as it stood before making further changes to it.
- You need to create a new snapshot in a particular folder within a workspace rather than at the workspace root.
- You're setting up a warehouse snapshot as part of a scheduled or automated capture process.
