---
plane: Fabric
spotultra_id: "670"
operation_id: RestorePoints_DeleteRestorePoint
capability: warehouse/restore-points/delete
method: DELETE
path: /v1/workspaces/{workspaceId}/warehouses/{warehouseId}/restorePoints/{restorePointId}
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 670 — RestorePoints_DeleteRestorePoint

## Commonly confused with

### Fabric 668 — RestorePoints_ListRestorePoints

Lists all restore points for a warehouse rather than removing one.

Choose Fabric 668 when: you want to see all restore points before deciding which one to remove.
Choose this operation when: you already know which restore point to delete.

### Fabric 669 — RestorePoints_CreateRestorePoint

Creates a new restore point rather than removing an existing one.

Choose Fabric 669 when: you want to add a new checkpoint for the warehouse.
Choose this operation when: you want to remove a checkpoint that already exists.

### Fabric 671 — RestorePoints_GetRestorePoint

Reads the restore point's properties rather than removing it.

Choose Fabric 671 when: you only want to view a restore point's details.
Choose this operation when: you want the restore point permanently removed, not just viewed.

### Fabric 672 — RestorePoints_UpdateRestorePoint

Modifies the restore point's properties rather than removing it entirely.

Choose Fabric 672 when: you want to keep the restore point but rename it or change its description.
Choose this operation when: you want the restore point gone entirely, not relabeled.

### Fabric 673 — RestorePoints_RestoreToRestorePoint

Reverts the warehouse's data to the restore point rather than removing the restore point itself.

Choose Fabric 673 when: you want the warehouse's data rolled back to match this restore point.
Choose this operation when: you want the restore point deleted, not used to roll back the warehouse.
