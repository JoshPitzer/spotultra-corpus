---
plane: Fabric
spotultra_id: "669"
operation_id: RestorePoints_CreateRestorePoint
capability: warehouse/restore-points/create
method: POST
path: /v1/workspaces/{workspaceId}/warehouses/{warehouseId}/restorePoints
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 669 — RestorePoints_CreateRestorePoint

## 1. Snapshotting before a bulk data load

A data engineer is about to run a large ETL job that will overwrite several tables in a warehouse. Before kicking it off, they create a restore point with a descriptive name so that if the load corrupts data or fails partway through, the warehouse can be reverted to its pre-load state. This operation is the right call because it captures the current state on demand, exactly when the risk begins.

## 2. Checkpointing before a schema change

A team is about to alter table structures in a production warehouse as part of a release. They create a labeled restore point immediately beforehand so the change has a known-good fallback point distinct from the automatic system-created restore points. This operation lets them establish that checkpoint at the precise moment they choose, with their own name and description attached.

## 3. Building a scheduled backup routine

An operations team wants a recurring safety net for a critical warehouse beyond what the platform creates automatically. They call this operation on a schedule to create a fresh, named restore point at regular intervals, giving them multiple recovery points to choose from if an issue is discovered later.
