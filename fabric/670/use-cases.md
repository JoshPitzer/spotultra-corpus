---
plane: Fabric
spotultra_id: "670"
operation_id: RestorePoints_DeleteRestorePoint
capability: warehouse/restore-points/delete
method: DELETE
path: /v1/workspaces/{workspaceId}/warehouses/{warehouseId}/restorePoints/{restorePointId}
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 670 — RestorePoints_DeleteRestorePoint

## 1. Cleaning up old manual checkpoints

An engineer has accumulated several user-defined restore points from past changes that are no longer relevant. To keep the list manageable, they delete the ones that are no longer needed. This operation removes each unneeded restore point directly by its ID.

## 2. Undoing a restore point created by mistake

Someone accidentally created a restore point with the wrong name, at the wrong time, or during a test that shouldn't have left a trace. Rather than leaving it cluttering the warehouse's restore point list, they delete it. This operation removes that specific mistaken restore point.

## 3. Enforcing a housekeeping policy

A platform team maintains a policy that user-defined restore points older than a certain age or no longer tied to an active change should be removed to control clutter. As part of that housekeeping process, they delete the restore points that qualify. This operation performs the removal for each one identified.
