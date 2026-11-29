---
plane: Fabric
spotultra_id: "590"
operation_id: Items_DeleteSnowflakeDatabase
capability: databases/snowflake-database/delete
method: DELETE
path: /v1/workspaces/{workspaceId}/snowflakeDatabases/{snowflakeDatabaseId}
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 590 — Items_DeleteSnowflakeDatabase

## Spec source

`tools/sources/authoring/databases/actions/snowflake-database.json` — the operation located by `"x-spotultra-spotultra-id": "590"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/databases/actions/snowflake-database.json` (spec record)

Deletes the specified Snowflake Database item. (`paths["/v1/workspaces/{workspaceId}/snowflakeDatabases/{snowflakeDatabaseId}"]["delete"].summary`)
Permissions: the caller must have write permissions for the Snowflake database. (`paths["/v1/workspaces/{workspaceId}/snowflakeDatabases/{snowflakeDatabaseId}"]["delete"].description`)
Required Delegated Scopes: Item.ReadWrite.All. (`paths["/v1/workspaces/{workspaceId}/snowflakeDatabases/{snowflakeDatabaseId}"]["delete"].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/snowflakedatabase/items/delete-snowflake-database

Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: DELETE https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/snowflakeDatabases/{snowflakeDatabaseId}, with optional query parameter hardDelete.
hardDelete: when set to true, the item is permanently deleted and cannot be recovered; when set to false or not specified, the item is soft-deleted if the item type supports it.
Responses: 200 OK — successfully deleted the Snowflake Database.
429 Too Many Requests: rate limit exceeded, with Retry-After header.
Other status codes include the common error code ItemNotFound.
Examples show `DELETE /v1/workspaces/{workspaceId}/snowflakeDatabases/{snowflakeDatabaseId}` both as a plain delete and as a hard delete that sets the optional boolean `hardDelete` query parameter to `true`, both returning status 200.
