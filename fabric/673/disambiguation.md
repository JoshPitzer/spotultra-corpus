---
plane: Fabric
spotultra_id: "673"
operation_id: RestorePoints_RestoreToRestorePoint
capability: warehouse/restore-points/restore
method: POST
path: /v1/workspaces/{workspaceId}/warehouses/{warehouseId}/restorePoints/{restorePointId}/restore
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 673 — RestorePoints_RestoreToRestorePoint

## Commonly confused with

### Fabric 668 — RestorePoints_ListRestorePoints

Lists the available restore points for a warehouse rather than reverting the warehouse to one of them.

Choose Fabric 668 when: you want to see which restore points exist for a warehouse before deciding what to do.
Choose this operation when: you already know which restore point you want and you want the warehouse's data reverted to it.

### Fabric 669 — RestorePoints_CreateRestorePoint

Creates a new restore point — a snapshot of the warehouse's current state — rather than reverting to an existing one.

Choose Fabric 669 when: you want to capture the warehouse's current state as a safety net for possible future use.
Choose this operation when: you want to revert the warehouse's data back to a restore point that already exists.

### Fabric 671 — RestorePoints_GetRestorePoint

Reads a single restore point's metadata (its name, description, creation details) rather than reverting the warehouse's data to it.

Choose Fabric 671 when: you want to check the details of a specific restore point, such as when it was created.
Choose this operation when: you want the warehouse's actual data content reverted to that restore point.

### Fabric 672 — RestorePoints_UpdateRestorePoint

Modifies a restore point's own properties, such as its name or description, rather than reverting the warehouse's data.

Choose Fabric 672 when: you want to rename or re-describe an existing restore point.
Choose this operation when: you want the warehouse's data reverted to what the restore point captured.

### Fabric 670 — RestorePoints_DeleteRestorePoint

Removes a restore point entirely rather than reverting the warehouse's data to it.

Choose Fabric 670 when: you want to delete a user-defined restore point you no longer need.
Choose this operation when: you want to use an existing restore point to revert the warehouse's data.
