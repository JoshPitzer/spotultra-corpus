---
plane: Fabric
spotultra_id: "672"
operation_id: RestorePoints_UpdateRestorePoint
capability: warehouse/restore-points/update
method: PATCH
path: /v1/workspaces/{workspaceId}/warehouses/{warehouseId}/restorePoints/{restorePointId}
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 672 — RestorePoints_UpdateRestorePoint

## Use this when

- You want to rename an existing restore point to something more descriptive after creating it.
- You need to fix a typo or update the description on a restore point you already made.
- You're organizing your restore points and want their names and descriptions to reflect what each one is for.
- You created a restore point without a name or description and now want to add one.
- You want to update a restore point's label to reflect a decision made after it was created, without touching the warehouse data it captured.
