---
plane: Fabric
spotultra_id: "652"
operation_id: Items_ListWarehouseSnapshots
capability: warehouse/warehouse-snapshot/list
method: GET
path: /v1/workspaces/{workspaceId}/warehouseSnapshots
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 652 — Items_ListWarehouseSnapshots

## 1. Auditing snapshots before a cleanup pass

A workspace administrator wants to review all warehouse snapshots in a workspace to decide which ones are stale and can be removed. Listing every snapshot, along with its parent warehouse and snapshot date, gives them the full picture before taking any deletion action.

## 2. Finding all snapshots of a given warehouse

An analyst needs to know how many point-in-time snapshots have been taken from a particular warehouse and when. Listing the workspace's warehouse snapshots and checking each one's `parentWarehouseId` and `snapshotDateTime` lets them build that picture.

## 3. Building an inventory dashboard of workspace snapshots

A tool that reports on workspace contents needs to enumerate every warehouse snapshot present, including ones tucked away in nested folders, to keep its inventory current. It calls this operation, following pagination via the continuation token, to retrieve the complete list.
