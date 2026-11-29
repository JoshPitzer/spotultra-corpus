---
plane: Fabric
spotultra_id: "617"
operation_id: Items_ListRestorableDeletedDatabases
capability: sql/sql-database/list-restorable-deleted
method: GET
path: /v1/workspaces/{workspaceId}/sqlDatabases/restorableDeletedDatabases
host: api.fabric.microsoft.com
is_write: false
document: evidence
---

# Fabric 617 — Items_ListRestorableDeletedDatabases

## Spec source

`tools/sources/authoring/sql/actions/sql-database.json` — the operation located by `"x-spotultra-spotultra-id": "617"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/sql/actions/sql-database.json` (spec record)

Gets the list of restorable deleted databases in the workspace. (`paths["/v1/workspaces/{workspaceId}/sqlDatabases/restorableDeletedDatabases"]["get"].summary`)
Required Delegated Scopes: SQLDatabase.ReadWrite.All or Item.ReadWrite.All. (`paths["/v1/workspaces/{workspaceId}/sqlDatabases/restorableDeletedDatabases"]["get"].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/sqldatabase/items/list-restorable-deleted-databases

Note: point-in-time restore (PITR) from deleted databases is currently in Preview.
Permissions: the caller must have a *viewer* workspace role, and the caller must have *read and write* permissions for the SQL database.
Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `GET https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/sqlDatabases/restorableDeletedDatabases`, with optional query parameters `recursive` (default true) and `rootFolderId`.
Response is a `RestorableDeletedSQLDatabases` object: a `value` array of `RestorableDeletedSQLDatabase` entries, each with the deleted database's Fabric `displayName` and a `properties` block containing `restorableDeletedDatabaseName` (the name to use when restoring), `earliestRestorePoint`, `latestRestorePoint`, and `deletionTimestamp`; plus `continuationToken`/`continuationUri` for paging.
Common error code: `ItemNotFound` — the requested item was not found. A 429 response returns a `Retry-After` header.
