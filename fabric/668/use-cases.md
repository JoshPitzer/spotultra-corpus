---
plane: Fabric
spotultra_id: "668"
operation_id: RestorePoints_ListRestorePoints
capability: warehouse/restore-points/list
method: GET
path: /v1/workspaces/{workspaceId}/warehouses/{warehouseId}/restorePoints
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 668 — RestorePoints_ListRestorePoints

## 1. Deciding which restore point to roll back to after a bad data load

After a failed data pipeline run corrupts a warehouse, an administrator needs to see what recovery options exist before restoring. Listing the warehouse's restore points shows both system-created and user-defined checkpoints with their timestamps, letting the administrator pick the most recent one that predates the bad load.

## 2. Confirming a pre-change restore point was captured

Before a large schema migration, a team lead created a user-defined restore point as a safety net and wants to confirm it exists and is recent. Listing the warehouse's restore points shows the entry with its `displayName`, `description`, and creation time, confirming the safety net is in place before the migration proceeds.

## 3. Auditing how many restore points a warehouse has under its retention policy

A workspace administrator reviewing storage and recovery posture wants to know how many restore points a specific warehouse currently retains, and whether the automatic eight-hour system-created checkpoints are being generated as expected. Listing the warehouse's restore points, paging through with the continuation token if needed, gives a full picture of what is currently available for recovery.
