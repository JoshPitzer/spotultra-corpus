---
plane: Fabric
spotultra_id: "654"
operation_id: Items_DeleteWarehouseSnapshot
capability: warehouse/warehouse-snapshot/delete
method: DELETE
path: /v1/workspaces/{workspaceId}/warehouseSnapshots/{warehouseSnapshotId}
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 654 — Items_DeleteWarehouseSnapshot

## Commonly confused with

### Fabric 652 — Items_ListWarehouseSnapshots

Lists all snapshots in a workspace rather than removing one.

Choose Fabric 652 when: the caller wants to see every warehouse snapshot in a workspace, for example to decide which ones are safe to remove.
Choose this operation when: the caller has already identified a specific snapshot's ID and wants it removed.

### Fabric 653 — Items_CreateWarehouseSnapshot

Creates a new snapshot rather than removing an existing one.

Choose Fabric 653 when: the caller wants to produce a new point-in-time snapshot of a parent warehouse.
Choose this operation when: the caller wants to remove a snapshot that already exists.

### Fabric 655 — Items_GetWarehouseSnapshot

Reads the snapshot's properties rather than removing it.

Choose Fabric 655 when: the caller wants to view a snapshot's current properties without affecting it.
Choose this operation when: the caller wants the snapshot removed from the workspace, not just inspected.

### Fabric 656 — Items_UpdateWarehouseSnapshot

Modifies the snapshot's properties, such as its name, description, or timestamp, rather than removing it entirely.

Choose Fabric 656 when: the caller wants to keep the snapshot but change its name, description, or the point in time it represents.
Choose this operation when: the caller wants the snapshot gone, not modified.
