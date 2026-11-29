---
plane: Fabric
spotultra_id: "615"
operation_id: Items_ListSQLDatabases
capability: sql/sql-database/list
method: GET
path: /v1/workspaces/{workspaceId}/sqlDatabases
host: api.fabric.microsoft.com
is_write: false
document: evidence
---

# Fabric 615 — Items_ListSQLDatabases

## Spec source

`tools/sources/authoring/sql/actions/sql-database.json` — the operation located by `"x-spotultra-spotultra-id": "615"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/sql/actions/sql-database.json` (spec record)

Permissions: the caller must have a *viewer* workspace role. (`paths["/v1/workspaces/{workspaceId}/sqlDatabases"]["get"].description`)
Required Delegated Scopes: Workspace.Read.All or Workspace.ReadWrite.All. (`paths["/v1/workspaces/{workspaceId}/sqlDatabases"]["get"].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/sqldatabase/items/list-sql-databases

Returns a list of SQL databases from the specified workspace. This API supports pagination.
Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `GET https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/sqlDatabases`, with optional query parameters `recursive` (default true — lists items in a folder and its nested folders, or the folder only), `rootFolderId` (filter to a specific root folder; defaults to the workspace), and `continuationToken` (retrieves the next page of results).
Response is a `SQLDatabases` object: a `value` array of `SQLDatabase` items, each with `id`, `displayName`, `description`, `type`, `workspaceId`, `properties` (`connectionString`, `databaseName`, `serverFqdn`, and optionally `earliestRestorePoint`, `latestRestorePoint`, `backupRetentionDays`, `collation`), and `sensitivityLabel`; plus `continuationToken`/`continuationUri` when more pages remain.
429 response returns a `Retry-After` header indicating how long to wait before retrying.
Common error code: `InvalidItemType` — invalid item type.

## Upstream change

The spec copy was brought to `sqlDatabase/swagger.json` paths["/workspaces/{workspaceId}/sqlDatabases"].get in https://github.com/microsoft/fabric-rest-api-specs.git at commit `3f8600f9cbe3105b91015db31a6cd96915eeebd4`, committed 2026-11-10 by tools/update-operations.

Contract members and keys that changed (+ added, - removed):

- `response.variants[200].members[value].items.members[+logicalId]`
