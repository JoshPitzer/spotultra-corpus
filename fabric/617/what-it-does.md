---
plane: Fabric
spotultra_id: "617"
operation_id: Items_ListRestorableDeletedDatabases
capability: sql/sql-database/list-restorable-deleted
method: GET
path: /v1/workspaces/{workspaceId}/sqlDatabases/restorableDeletedDatabases
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 617 — Items_ListRestorableDeletedDatabases

## Operation

GET `/v1/workspaces/{workspaceId}/sqlDatabases/restorableDeletedDatabases` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation lists the SQL databases that have been deleted from a workspace but are still within their window to be restored through point-in-time restore. It does not list the databases currently active in the workspace, and it does not itself restore anything — it only surfaces which deleted databases remain recoverable and the time range within which each one can be restored.

Like the active-database listing, results can be narrowed to a folder using `rootFolderId`, and `recursive` controls whether nested folders are included.

## What it returns or changes

The response is a `RestorableDeletedSQLDatabases` object with a `value` array. Each entry gives the deleted database's Fabric `displayName` and a `properties` block containing `restorableDeletedDatabaseName` (the exact name to reference when restoring it), `earliestRestorePoint`, `latestRestorePoint`, and `deletionTimestamp`. A `continuationToken`/`continuationUri` appears when more results remain. Nothing in the tenant changes as a result of this call.

## Who can call it and at what scope

Results are scoped to the single workspace named in the path. The caller must have a *viewer* role on the workspace, and must additionally have *read and write* permissions for the SQL database. The required delegated scopes are SQLDatabase.ReadWrite.All or Item.ReadWrite.All. Supported identities are user, service principal, and managed identity.

## Limitations

Point-in-time restore (PITR) from deleted databases, and therefore this listing, is currently in Preview. The `ItemNotFound` error code can be returned. A 429 response includes a `Retry-After` header.
