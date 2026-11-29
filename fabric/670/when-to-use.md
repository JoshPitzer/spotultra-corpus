---
plane: Fabric
spotultra_id: "670"
operation_id: RestorePoints_DeleteRestorePoint
capability: warehouse/restore-points/delete
method: DELETE
path: /v1/workspaces/{workspaceId}/warehouses/{warehouseId}/restorePoints/{restorePointId}
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 670 — RestorePoints_DeleteRestorePoint

## Use this when

- You have a user-defined restore point that's no longer needed and want to remove it.
- You're cleaning up old manual checkpoints to reduce clutter among a warehouse's restore points.
- A restore point was created by mistake or with the wrong data captured, and you want it gone.
- You're enforcing a retention or housekeeping policy that removes restore points once they're no longer useful.
- You want to free up whatever quota or limit applies to the number of restore points kept for a warehouse.
