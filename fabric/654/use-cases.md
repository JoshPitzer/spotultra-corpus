---
plane: Fabric
spotultra_id: "654"
operation_id: Items_DeleteWarehouseSnapshot
capability: warehouse/warehouse-snapshot/delete
method: DELETE
path: /v1/workspaces/{workspaceId}/warehouseSnapshots/{warehouseSnapshotId}
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 654 — Items_DeleteWarehouseSnapshot

## 1. Cleaning up a temporary test snapshot

A developer created a warehouse snapshot to validate a data comparison and no longer needs it once the test is done. Deleting the snapshot by its ID removes it from the workspace, keeping the item list free of clutter.

## 2. Permanently removing a snapshot that contains sensitive data

An administrator needs to make sure a warehouse snapshot with an outdated sensitivity label is gone for good, with no chance of recovery. Deleting the snapshot with `hardDelete` set to true permanently removes it, bypassing the recoverable soft-delete state.

## 3. Removing a snapshot before shrinking the retention period

A workspace owner is about to reduce the configured data retention period and knows a particular old snapshot's timestamp will fall outside the new window. Deleting that snapshot clears the obstacle so the retention period can be reduced without being blocked.
