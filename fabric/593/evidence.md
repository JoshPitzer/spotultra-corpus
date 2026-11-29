---
plane: Fabric
spotultra_id: "593"
operation_id: Items_GetSnowflakeDatabaseDefinition
capability: databases/snowflake-database/get-definition
method: POST
path: /v1/workspaces/{workspaceId}/snowflakeDatabases/{snowflakeDatabaseId}/getDefinition
host: api.fabric.microsoft.com
is_write: false
document: evidence
---

# Fabric 593 — Items_GetSnowflakeDatabaseDefinition

## Spec source

`tools/sources/authoring/databases/actions/snowflake-database.json` — the operation located by `"x-spotultra-spotultra-id": "593"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/databases/actions/snowflake-database.json` (spec record)

Permissions: the caller must have read and write permissions for the Snowflake database. (`paths["/v1/workspaces/{workspaceId}/snowflakeDatabases/{snowflakeDatabaseId}/getDefinition"]["post"].description`)
Required Delegated Scopes: Item.ReadWrite.All. (`paths["/v1/workspaces/{workspaceId}/snowflakeDatabases/{snowflakeDatabaseId}/getDefinition"]["post"].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/snowflakedatabase/items/get-snowflake-database-definition

Returns the specified Snowflake Database public definition. This API supports long running operations (LRO).
Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: POST https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/snowflakeDatabases/{snowflakeDatabaseId}/getDefinition, with optional query parameter format — the format of the Snowflake database public definition.
Responses: 200 OK returns a SnowflakeDatabaseDefinitionResponse containing a definition object (format, parts — each with path, payload, payloadType). 202 Accepted means retrieving the definition is in progress, returning Location, x-ms-operation-id, and Retry-After headers.
429 Too Many Requests: rate limit exceeded, with Retry-After header.
Other status codes include the common error code OperationNotSupportedForItem.
Example 200 response shows a `definition` object whose always-present `parts` array holds one part, `SnowflakeDatabaseProperties.json`, with optional `path` (string), `payload` (base64-encoded string) and `payloadType` (`InlineBase64`).

## Effect — non-mutating POST

This operation is a definition retrieval: it returns the definition the item already holds, and
no request member it accepts changes stored state. Its POST verb, and any long-running-operation
lifecycle it uses to deliver that answer, do not make it a write.

The captured source therefore declares `x-spotultra-effect: "read"` on this operation and the
contract carries top-level `effect: "read"`, exactly as the two inherited controls fabric/14 and
fabric/464 already do. The classification is declared per operation from that operation's own
evidence; it is never inferred from the HTTP method, and no other POST is reclassified by it.

Nothing else about this operation changes. The method, path, host, execution identity, request
members, response variants, lifecycle and pagination are all exactly as they were.
