---
plane: Fabric
spotultra_id: "627"
operation_id: Items_UpdateSQLDatabasesDefinition
capability: sql/sql-database/update-definition
method: POST
path: /v1/workspaces/{workspaceId}/sqlDatabases/{sqlDatabaseId}/updateDefinition
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 627 — Items_UpdateSQLDatabasesDefinition

## Spec source

`tools/sources/authoring/sql/actions/sql-database.json` — the operation located by `"x-spotultra-spotultra-id": "627"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/sql/actions/sql-database.json` (spec record)

Updating the SQL database's definition does not affect its sensitivity label. (`paths["/v1/workspaces/{workspaceId}/sqlDatabases/{sqlDatabaseId}/updateDefinition"]["post"].description`)
Permissions: the caller must have *read and write* permissions for the SQL database. (`paths["/v1/workspaces/{workspaceId}/sqlDatabases/{sqlDatabaseId}/updateDefinition"]["post"].description`)
Required Delegated Scopes: SQLDatabase.ReadWrite.All or Item.ReadWrite.All. (`paths["/v1/workspaces/{workspaceId}/sqlDatabases/{sqlDatabaseId}/updateDefinition"]["post"].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/sqldatabase/items/update-sql-database-definition

The operation replaces the specified SQL database's definition, and handling the call as a long-running operation (LRO) is supported.
Supported Microsoft Entra identities: user, service principal and managed identity.
Interface: `POST https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/sqlDatabases/{sqlDatabaseId}/updateDefinition`. Its optional boolean query parameter `updateMetadata`, when true and the definition contains a `.platform` file, has the item's metadata refreshed from the metadata in that file.
The `UpdateSQLDatabaseDefinitionRequest` body must contain a `definition` object made of `format` and `parts`, where each part has `path`, `payload` and `payloadType`.
A 200 OK response means the update finished at once; a 202 Accepted response means it is still running and comes with `Location`, `x-ms-operation-id` and `Retry-After` headers.
The common error codes are `OperationNotSupportedForItem` and `CorruptedPayload`, and a 429 response includes a `Retry-After` header.
