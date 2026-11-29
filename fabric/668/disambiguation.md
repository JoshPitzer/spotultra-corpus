---
plane: Fabric
spotultra_id: "668"
operation_id: RestorePoints_ListRestorePoints
capability: warehouse/restore-points/list
method: GET
path: /v1/workspaces/{workspaceId}/warehouses/{warehouseId}/restorePoints
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 668 — RestorePoints_ListRestorePoints

## Commonly confused with

### Fabric 669 — RestorePoints_CreateRestorePoint

Creates a new restore point for a warehouse rather than listing existing ones.

Choose Fabric 669 when: the caller wants to capture a new recovery checkpoint of the warehouse right now, for example before a large modification.
Choose this operation when: the caller wants to see the restore points that already exist for a warehouse.

### Fabric 671 — RestorePoints_GetRestorePoint

Retrieves one specific restore point rather than listing all of them.

Choose Fabric 671 when: the caller already knows a restore point's ID and wants only that one restore point's properties.
Choose this operation when: the caller wants the full set of restore points available for a warehouse, or doesn't yet know a specific restore point's ID.

### Fabric 672 — RestorePoints_UpdateRestorePoint

Modifies an existing restore point's properties, such as its display name or description, rather than listing them.

Choose Fabric 672 when: the caller wants to rename or redescribe a restore point that already exists.
Choose this operation when: the caller wants to see what restore points exist, not change any of them.

### Fabric 670 — RestorePoints_DeleteRestorePoint

Removes an existing restore point rather than listing them.

Choose Fabric 670 when: the caller wants to permanently remove a specific user-defined restore point.
Choose this operation when: the caller wants to see the restore points that exist for a warehouse, not remove any.

### Fabric 673 — RestorePoints_RestoreToRestorePoint

Reverts the warehouse's data to a restore point rather than listing the available restore points.

Choose Fabric 673 when: the caller wants to roll the warehouse back to the state captured by a specific restore point.
Choose this operation when: the caller wants to see which restore points are available before deciding whether, or to which one, to restore.
