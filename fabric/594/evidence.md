---
plane: Fabric
spotultra_id: "594"
operation_id: Items_UpdateSnowflakeDatabaseDefinition
capability: databases/snowflake-database/update-definition
method: POST
path: /v1/workspaces/{workspaceId}/snowflakeDatabases/{snowflakeDatabaseId}/updateDefinition
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 594 — Items_UpdateSnowflakeDatabaseDefinition

## Spec source

`tools/sources/authoring/databases/actions/snowflake-database.json` — the operation located by `"x-spotultra-spotultra-id": "594"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/databases/actions/snowflake-database.json` (spec record)

Permissions: the caller must have read and write permissions for the Snowflake database. (`paths["/v1/workspaces/{workspaceId}/snowflakeDatabases/{snowflakeDatabaseId}/updateDefinition"]["post"].description`)
Required Delegated Scopes: Item.ReadWrite.All. (`paths["/v1/workspaces/{workspaceId}/snowflakeDatabases/{snowflakeDatabaseId}/updateDefinition"]["post"].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/snowflakedatabase/items/update-snowflake-database-definition

Overrides the definition for the specified Snowflake Database. This API supports long running operations (LRO).
Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: POST https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/snowflakeDatabases/{snowflakeDatabaseId}/updateDefinition.
Request body: definition (required) — the Snowflake Database public definition object (format, parts — each with path, payload, payloadType).
Responses: 200 OK — request completed successfully. 202 Accepted means update definition is in progress, returning Location, x-ms-operation-id, and Retry-After headers.
429 Too Many Requests: rate limit exceeded, with Retry-After header.
Other status codes include the common error codes OperationNotSupportedForItem and CorruptedPayload.
Example shows `POST /v1/workspaces/{workspaceId}/snowflakeDatabases/{snowflakeDatabaseId}/updateDefinition` with a required `definition` object whose required `parts` array holds one part, `SnowflakeDatabaseProperties.json` (optional `path` string, base64-encoded `payload` string, `payloadType` `InlineBase64`), returning either 200 or 202 with LRO tracking headers.

## Service behaviour

On 2026-12-23 and 2026-12-24 (UTC), in a development tenant, seven updates of four items, with either file name the type accepts and with different database names, all reported success. None changed the item when it was read back. No item had a working Snowflake connection.
