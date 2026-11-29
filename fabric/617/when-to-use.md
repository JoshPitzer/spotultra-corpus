---
plane: Fabric
spotultra_id: "617"
operation_id: Items_ListRestorableDeletedDatabases
capability: sql/sql-database/list-restorable-deleted
method: GET
path: /v1/workspaces/{workspaceId}/sqlDatabases/restorableDeletedDatabases
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 617 — Items_ListRestorableDeletedDatabases

## Use this when

- A SQL database was deleted and you need to find out whether it can still be restored.
- You need the exact restorable name to reference when recreating a deleted database from a restore point.
- You want to know the earliest and latest points in time a deleted database can be restored to.
- You need to check how long ago a deleted database was removed before its restore window closes.
- You're auditing a workspace for databases that were deleted and are still recoverable.
- You want the full list of recoverable deleted databases in a workspace before deciding which one to restore.
