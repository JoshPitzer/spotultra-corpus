---
plane: Fabric
spotultra_id: "656"
operation_id: Items_UpdateWarehouseSnapshot
capability: warehouse/warehouse-snapshot/update
method: PATCH
path: /v1/workspaces/{workspaceId}/warehouseSnapshots/{warehouseSnapshotId}
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 656 — Items_UpdateWarehouseSnapshot

## Commonly confused with

### Fabric 652 — Items_ListWarehouseSnapshots

Lists all snapshots in a workspace rather than modifying one.

Choose Fabric 652 when: the caller wants to see every warehouse snapshot in a workspace before deciding which one to change.
Choose this operation when: the caller already has a specific snapshot's ID and wants to change its name, description, or timestamp.

### Fabric 653 — Items_CreateWarehouseSnapshot

Creates a new snapshot rather than modifying an existing one.

Choose Fabric 653 when: the caller wants to produce a brand-new point-in-time snapshot of a parent warehouse.
Choose this operation when: the caller wants to change the name, description, or timestamp of a snapshot that already exists.

### Fabric 655 — Items_GetWarehouseSnapshot

Reads the snapshot's current properties rather than changing them.

Choose Fabric 655 when: the caller wants to view a snapshot's current name, description, or timestamp without changing anything.
Choose this operation when: the caller wants to change a snapshot's name, description, or the timestamp it represents.

### Fabric 654 — Items_DeleteWarehouseSnapshot

Removes the snapshot entirely rather than modifying its properties.

Choose Fabric 654 when: the caller wants to permanently remove a warehouse snapshot from the workspace.
Choose this operation when: the caller wants to keep the snapshot but change its name, description, or timestamp.
