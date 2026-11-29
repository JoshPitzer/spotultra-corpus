---
plane: Fabric
spotultra_id: "619"
operation_id: Items_GetSQLDatabase
capability: sql/sql-database/get
method: GET
path: /v1/workspaces/{workspaceId}/sqlDatabases/{sqlDatabaseId}
host: api.fabric.microsoft.com
is_write: false
document: evidence
---

# Fabric 619 — Items_GetSQLDatabase

## Spec source

`tools/sources/authoring/sql/actions/sql-database.json` — the operation located by `"x-spotultra-spotultra-id": "619"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/sql/actions/sql-database.json` (spec record)

Returns properties of the specified SQL database. (`paths["/v1/workspaces/{workspaceId}/sqlDatabases/{sqlDatabaseId}"]["get"].summary`)
Permissions: the caller must have *read* permissions for the SQL database. (`paths["/v1/workspaces/{workspaceId}/sqlDatabases/{sqlDatabaseId}"]["get"].description`)
Required Delegated Scopes: SQLDatabase.Read.All or SQLDatabase.ReadWrite.All or Item.Read.All or Item.ReadWrite.All. (`paths["/v1/workspaces/{workspaceId}/sqlDatabases/{sqlDatabaseId}"]["get"].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/sqldatabase/items/get-sql-database

Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `GET https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/sqlDatabases/{sqlDatabaseId}`.
Response is a `SQLDatabase` object: `id`, `displayName`, `description`, `type`, `workspaceId`, `folderId`, `tags`, `defaultIdentity`, `sensitivityLabel`, and `properties` containing `connectionString`, `databaseName`, `serverFqdn`, and — when available — `earliestRestorePoint`, `latestRestorePoint`, `backupRetentionDays`, and `collation`.
Common error code: `ItemNotFound` — the requested item was not found. A 429 response returns a `Retry-After` header.

## Upstream change

The spec copy was brought to `sqlDatabase/swagger.json` paths["/workspaces/{workspaceId}/sqlDatabases/{sqlDatabaseId}"].get in https://github.com/microsoft/fabric-rest-api-specs.git at commit `3f8600f9cbe3105b91015db31a6cd96915eeebd4`, committed 2026-11-10 by tools/update-operations.

Contract members and keys that changed (+ added, - removed):

- `response.variants[200].members[+logicalId]`
