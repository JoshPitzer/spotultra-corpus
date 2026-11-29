---
plane: Fabric
spotultra_id: "654"
operation_id: Items_DeleteWarehouseSnapshot
capability: warehouse/warehouse-snapshot/delete
method: DELETE
path: /v1/workspaces/{workspaceId}/warehouseSnapshots/{warehouseSnapshotId}
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 654 — Items_DeleteWarehouseSnapshot

## Use this when

- You no longer need a warehouse snapshot and want to remove it from the workspace.
- You created a test or temporary warehouse snapshot and want to clean it up.
- You want to permanently and unrecoverably remove a warehouse snapshot, bypassing any recovery option.
- You're clearing out old warehouse snapshots to reduce clutter in a workspace's item list.
- You need to delete a snapshot before it falls outside a workspace's data retention window.
- You're removing a snapshot that was created by mistake.
