---
plane: Fabric
spotultra_id: "656"
operation_id: Items_UpdateWarehouseSnapshot
capability: warehouse/warehouse-snapshot/update
method: PATCH
path: /v1/workspaces/{workspaceId}/warehouseSnapshots/{warehouseSnapshotId}
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 656 — Items_UpdateWarehouseSnapshot

## 1. Renaming a warehouse snapshot for clarity

A workspace owner notices a warehouse snapshot was given a vague name when it was created and wants it to reflect its purpose, such as "Month-end close snapshot." Updating the snapshot's `displayName` changes how it's labeled in the workspace without disturbing the underlying data it points to.

## 2. Advancing a snapshot's timestamp before a retention window shrinks

An administrator is about to reduce a workspace's data retention period and learns that doing so would invalidate an existing snapshot whose timestamp would fall outside the new window. Updating the snapshot's `snapshotDateTime` to a more recent point in time keeps it within the new retention window so the retention change can proceed.

## 3. Refreshing a snapshot to the warehouse's current state

An analyst who created a snapshot for testing wants it to reflect the warehouse's data as of right now, rather than recreating the item from scratch. Updating the snapshot without specifying a `snapshotDateTime` moves it to the current date and time, refreshing the point-in-time view it exposes.
