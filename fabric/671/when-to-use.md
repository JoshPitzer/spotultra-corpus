---
plane: Fabric
spotultra_id: "671"
operation_id: RestorePoints_GetRestorePoint
capability: warehouse/restore-points/get
method: GET
path: /v1/workspaces/{workspaceId}/warehouses/{warehouseId}/restorePoints/{restorePointId}
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 671 — RestorePoints_GetRestorePoint

## Use this when

- You already know a restore point's ID and want to see its current name, description, and creation details.
- You want to confirm exactly when a specific restore point was created and who or what created it.
- You need to check whether a particular restore point is user-defined or system-created before deciding what to do with it.
- You're verifying that a restore point you created earlier was recorded correctly, before relying on it later.
- You want to display a single restore point's details to a user or in a report without listing every restore point for the warehouse.
