---
plane: Fabric
spotultra_id: "656"
operation_id: Items_UpdateWarehouseSnapshot
capability: warehouse/warehouse-snapshot/update
method: PATCH
path: /v1/workspaces/{workspaceId}/warehouseSnapshots/{warehouseSnapshotId}
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 656 — Items_UpdateWarehouseSnapshot

## Use this when

- You want to rename an existing warehouse snapshot.
- You need to update the description of a warehouse snapshot.
- You want to advance a warehouse snapshot to reflect a more recent point in the parent warehouse's data.
- You need to move a snapshot's timestamp to a specific point in time within the retention window.
- You have a warehouse snapshot that's about to fall outside a shrinking retention period and want to bring its timestamp forward so it stays valid.
- You want to change how a warehouse snapshot appears in the workspace without deleting and recreating it.
