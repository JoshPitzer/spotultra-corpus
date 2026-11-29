---
plane: Fabric
spotultra_id: "655"
operation_id: Items_GetWarehouseSnapshot
capability: warehouse/warehouse-snapshot/get
method: GET
path: /v1/workspaces/{workspaceId}/warehouseSnapshots/{warehouseSnapshotId}
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 655 — Items_GetWarehouseSnapshot

## Commonly confused with

### Fabric 652 — Items_ListWarehouseSnapshots

Lists all warehouse snapshots in a workspace rather than retrieving one by ID.

Choose Fabric 652 when: the caller wants to see every warehouse snapshot in a workspace, optionally scoped to a folder, without already knowing a specific snapshot's ID.
Choose this operation when: the caller already has a specific warehouse snapshot's ID and wants that one snapshot's current properties.

### Fabric 653 — Items_CreateWarehouseSnapshot

Creates a new warehouse snapshot rather than retrieving the properties of an existing one.

Choose Fabric 653 when: the caller wants to produce a new point-in-time snapshot of a parent warehouse.
Choose this operation when: the caller wants to read the properties of a warehouse snapshot that already exists.

### Fabric 656 — Items_UpdateWarehouseSnapshot

Modifies the snapshot's display name, description, or the timestamp it represents rather than just reading its properties.

Choose Fabric 656 when: the caller wants to change a warehouse snapshot's name, description, or the point in time it captures.
Choose this operation when: the caller wants to view a snapshot's current properties without changing anything.

### Fabric 654 — Items_DeleteWarehouseSnapshot

Removes the snapshot entirely rather than reading its properties.

Choose Fabric 654 when: the caller wants to permanently remove a warehouse snapshot from the workspace.
Choose this operation when: the caller wants to inspect a snapshot's current properties, not remove it.
