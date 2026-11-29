---
plane: Fabric
spotultra_id: "673"
operation_id: RestorePoints_RestoreToRestorePoint
capability: warehouse/restore-points/restore
method: POST
path: /v1/workspaces/{workspaceId}/warehouses/{warehouseId}/restorePoints/{restorePointId}/restore
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 673 — RestorePoints_RestoreToRestorePoint

## 1. Undoing a bad data load

A nightly ETL job wrote malformed rows into a warehouse before anyone noticed, and now downstream reports are wrong. Someone with restore permission on the warehouse wants the warehouse's data put back to the restore point captured right before the load ran, undoing the bad write in one step.

## 2. Recovering from an accidental bulk delete

An analyst accidentally ran a delete against several tables in a warehouse and there is no simple way to reconstruct the removed rows manually. Restoring the warehouse to a restore point taken earlier that day brings the deleted data back by reverting the whole warehouse to its prior state.

## 3. Rolling back before a risky change

Before running a large schema migration, a team created a restore point as a safety net. The migration caused unexpected data corruption, so the team restores the warehouse to that pre-migration restore point, reverting the warehouse's actual data content to how it was just before the migration began.
