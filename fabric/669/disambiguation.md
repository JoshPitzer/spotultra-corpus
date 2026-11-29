---
plane: Fabric
spotultra_id: "669"
operation_id: RestorePoints_CreateRestorePoint
capability: warehouse/restore-points/create
method: POST
path: /v1/workspaces/{workspaceId}/warehouses/{warehouseId}/restorePoints
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 669 — RestorePoints_CreateRestorePoint

## Commonly confused with

### Fabric 668 — RestorePoints_ListRestorePoints

Lists the existing restore points for a warehouse rather than creating a new one.

Choose Fabric 668 when: you want to see what restore points already exist for a warehouse.
Choose this operation when: you want a brand new restore point created for the warehouse right now.

### Fabric 671 — RestorePoints_GetRestorePoint

Retrieves one specific existing restore point's properties rather than creating a new one.

Choose Fabric 671 when: you already know a restore point's ID and want to read its details.
Choose this operation when: no matching restore point exists yet and you need one created.

### Fabric 672 — RestorePoints_UpdateRestorePoint

Modifies an existing restore point's name or description rather than creating a new one.

Choose Fabric 672 when: a restore point already exists and you just want to rename it or change its description.
Choose this operation when: you need a new restore point, not a change to one that already exists.

### Fabric 670 — RestorePoints_DeleteRestorePoint

Removes an existing restore point rather than creating a new one.

Choose Fabric 670 when: you want to get rid of a restore point you no longer need.
Choose this operation when: you want to add a new restore point, not remove one.

### Fabric 673 — RestorePoints_RestoreToRestorePoint

Reverts the warehouse's data to an existing restore point rather than creating a new restore point.

Choose Fabric 673 when: you want the warehouse's data rolled back to match a restore point that already exists.
Choose this operation when: you want to establish a new checkpoint, not roll the warehouse back to an old one.
