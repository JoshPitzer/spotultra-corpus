---
plane: Fabric
spotultra_id: "591"
operation_id: Items_GetSnowflakeDatabase
capability: databases/snowflake-database/get
method: GET
path: /v1/workspaces/{workspaceId}/snowflakeDatabases/{snowflakeDatabaseId}
host: api.fabric.microsoft.com
is_write: false
document: evidence
---

# Fabric 591 — Items_GetSnowflakeDatabase

## Spec source

`tools/sources/authoring/databases/actions/snowflake-database.json` — the operation located by `"x-spotultra-spotultra-id": "591"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/databases/actions/snowflake-database.json` (spec record)

Returns properties of the specified Snowflake Database item. (`paths["/v1/workspaces/{workspaceId}/snowflakeDatabases/{snowflakeDatabaseId}"]["get"].summary`)
Permissions: the caller must have read permissions for the Snowflake database. (`paths["/v1/workspaces/{workspaceId}/snowflakeDatabases/{snowflakeDatabaseId}"]["get"].description`)
Required Delegated Scopes: Item.Read.All or Item.ReadWrite.All. (`paths["/v1/workspaces/{workspaceId}/snowflakeDatabases/{snowflakeDatabaseId}"]["get"].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/snowflakedatabase/items/get-snowflake-database

Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: GET https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/snowflakeDatabases/{snowflakeDatabaseId}.
Response 200 OK returns a SnowflakeDatabase object with id, displayName, description, properties (snowflakeDatabaseName, connectionId, onelakeTablesPath, snowflakeVolumePath, sqlEndpointProperties, defaultSchema), type, workspaceId, and sensitivityLabel.
429 Too Many Requests: rate limit exceeded, with Retry-After header.
Other status codes include the common error code ItemNotFound.

## Upstream change

The spec copy was brought to `snowflakeDatabase/swagger.json` paths["/workspaces/{workspaceId}/snowflakeDatabases/{snowflakeDatabaseId}"].get in https://github.com/microsoft/fabric-rest-api-specs.git at commit `3f8600f9cbe3105b91015db31a6cd96915eeebd4`, committed 2026-11-10 by tools/update-operations.

Contract members and keys that changed (+ added, - removed):

- `response.variants[200].members[+logicalId]`
