---
plane: Fabric
spotultra_id: "671"
operation_id: RestorePoints_GetRestorePoint
capability: warehouse/restore-points/get
method: GET
path: /v1/workspaces/{workspaceId}/warehouses/{warehouseId}/restorePoints/{restorePointId}
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 671 — RestorePoints_GetRestorePoint

## Commonly confused with

### Fabric 668 — RestorePoints_ListRestorePoints

Lists all restore points for a warehouse rather than retrieving one by ID.

Choose Fabric 668 when: you don't know a specific restore point's ID and want to see all restore points for a warehouse.
Choose this operation when: you already have a restore point ID and want just that one's properties.

### Fabric 669 — RestorePoints_CreateRestorePoint

Creates a new restore point rather than retrieving an existing one.

Choose Fabric 669 when: no suitable restore point exists yet and you need to create one.
Choose this operation when: the restore point already exists and you just want to read its properties.

### Fabric 672 — RestorePoints_UpdateRestorePoint

Modifies the restore point's properties rather than just reading them.

Choose Fabric 672 when: you want to change a restore point's name or description.
Choose this operation when: you only want to view the restore point's current properties, without changing anything.

### Fabric 670 — RestorePoints_DeleteRestorePoint

Removes the restore point rather than reading its properties.

Choose Fabric 670 when: you want to permanently remove a restore point.
Choose this operation when: you want to inspect the restore point, not remove it.

### Fabric 673 — RestorePoints_RestoreToRestorePoint

Reverts the warehouse's data to the restore point rather than just reading the restore point's metadata.

Choose Fabric 673 when: you want the warehouse's data rolled back to match this restore point.
Choose this operation when: you only want to see the restore point's details, not change the warehouse's data.
