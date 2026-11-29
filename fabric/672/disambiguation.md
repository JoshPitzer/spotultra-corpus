---
plane: Fabric
spotultra_id: "672"
operation_id: RestorePoints_UpdateRestorePoint
capability: warehouse/restore-points/update
method: PATCH
path: /v1/workspaces/{workspaceId}/warehouses/{warehouseId}/restorePoints/{restorePointId}
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 672 — RestorePoints_UpdateRestorePoint

## Commonly confused with

### Fabric 668 — RestorePoints_ListRestorePoints

Lists all restore points for a warehouse rather than modifying one.

Choose Fabric 668 when: you want to see all restore points before deciding which one to change.
Choose this operation when: you already know which restore point to modify and just want to rename it or change its description.

### Fabric 669 — RestorePoints_CreateRestorePoint

Creates a new restore point rather than modifying an existing one.

Choose Fabric 669 when: no restore point yet exists for what you need and you must create one.
Choose this operation when: the restore point already exists and only its name or description needs to change.

### Fabric 671 — RestorePoints_GetRestorePoint

Reads the restore point's current properties rather than changing them.

Choose Fabric 671 when: you only want to view the restore point's current name and description.
Choose this operation when: you want to change the restore point's name or description, not just view it.

### Fabric 670 — RestorePoints_DeleteRestorePoint

Removes the restore point entirely rather than modifying its properties.

Choose Fabric 670 when: you want to get rid of the restore point altogether.
Choose this operation when: you want to keep the restore point but change its name or description.

### Fabric 673 — RestorePoints_RestoreToRestorePoint

Reverts the warehouse's data to the restore point rather than modifying the restore point's own metadata.

Choose Fabric 673 when: you want the warehouse's data rolled back to match this restore point.
Choose this operation when: you only want to change the restore point's label, not the warehouse's data.
