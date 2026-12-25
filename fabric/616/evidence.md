---
plane: Fabric
spotultra_id: "616"
operation_id: Items_CreateSQLDatabase
capability: sql/sql-database/create
method: POST
path: /v1/workspaces/{workspaceId}/sqlDatabases
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 616 — Items_CreateSQLDatabase

## Spec source

`tools/sources/authoring/sql/actions/sql-database.json` — the operation located by `"x-spotultra-spotultra-id": "616"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/sql/actions/sql-database.json` (spec record)

Permissions: the caller must have a *contributor* workspace role. (`paths["/v1/workspaces/{workspaceId}/sqlDatabases"]["post"].description`)
Required Delegated Scopes: SQLDatabase.ReadWrite.All or Item.ReadWrite.All. (`paths["/v1/workspaces/{workspaceId}/sqlDatabases"]["post"].description`)
Limitations: to create a SQL database the workspace must be on a supported Fabric capacity. (`paths["/v1/workspaces/{workspaceId}/sqlDatabases"]["post"].description`)
Common error codes: `InvalidItemType`, `ItemDisplayNameAlreadyInUse`, `CorruptedPayload`, `WorkspaceItemsLimitExceeded`. (`paths["/v1/workspaces/{workspaceId}/sqlDatabases"]["post"].responses.default.description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/sqldatabase/items/create-sql-database

Creates a SQL database in the specified workspace. This API supports long running operations (LRO).
To create a SQL database with a public definition, refer to the SQLDatabase definition article.
Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `POST https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/sqlDatabases`.
Request body fields: `displayName` (required), `description` (max 256 characters), `folderId` (defaults to the workspace root), `creationPayload` (one of New, Restore, or RestoreDeletedDatabase creation modes), `definition` (an optional public definition to seed the database with), and `sensitivityLabelSettings`.
Responses: 201 Created returns the new `SQLDatabase`; 202 Accepted means provisioning is in progress and returns `Location`, `x-ms-operation-id`, and `Retry-After` headers for tracking the long-running operation.
The `New` creation mode accepts `backupRetentionDays` (1–35) and `collation`; the `Restore` mode requires `sourceDatabaseReference` and `restorePointInTime`; the `RestoreDeletedDatabase` mode (noted as Preview for point-in-time restore from deleted databases) requires `restorableDeletedDatabaseName` and `restorePointInTime`.

## Upstream change

The spec copy was brought to `sqlDatabase/swagger.json` paths["/workspaces/{workspaceId}/sqlDatabases"].post in https://github.com/microsoft/fabric-rest-api-specs.git at commit `3f8600f9cbe3105b91015db31a6cd96915eeebd4`, committed 2026-11-10 by tools/update-operations.

Contract members and keys that changed (+ added, - removed):

- `body.members[+creationPayload.backupRetentionDays]`
- `body.members[+creationPayload.collation]`
- `body.members[+creationPayload.restorePointInTime]`
- `body.members[+creationPayload.sourceDatabaseReference.itemId]`
- `body.members[+creationPayload.sourceDatabaseReference.workspaceId]`
- `body.members[+creationPayload.sourceDatabaseReference.referenceType]`
- `body.members[+creationPayload.restorableDeletedDatabaseName]`
- `body.discriminators`
- `response.variants[201].members[+logicalId]`

## Service behaviour

On 2026-12-23 (UTC), in a development tenant, creates in a workspace whose capacity had reached its number of SQL databases were refused with `SqlDatabasePerCapacityLimitReached`, on the request or as the result of the long-running operation.
