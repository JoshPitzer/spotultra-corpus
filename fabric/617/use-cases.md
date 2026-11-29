---
plane: Fabric
spotultra_id: "617"
operation_id: Items_ListRestorableDeletedDatabases
capability: sql/sql-database/list-restorable-deleted
method: GET
path: /v1/workspaces/{workspaceId}/sqlDatabases/restorableDeletedDatabases
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 617 — Items_ListRestorableDeletedDatabases

## 1. Checking whether an accidentally deleted database can come back

Someone deleted a SQL database by mistake and wants to know if it can still be recovered. Listing the workspace's restorable deleted databases shows whether that database still appears, along with its earliest and latest restore points, before its recovery window closes.

## 2. Getting the exact name needed to restore a deleted database

A team wants to restore a database that was deleted last week, but restoring it requires the precise `restorableDeletedDatabaseName`, not just the display name they remember. Listing the restorable deleted databases returns that exact name alongside the display name, so it can be passed into a restore request.

## 3. Auditing recently deleted databases in a workspace

A workspace administrator wants to review every database deleted from the workspace that is still recoverable, along with when each was deleted. Listing the restorable deleted databases returns each one's `deletionTimestamp` and restore point range for that review.
