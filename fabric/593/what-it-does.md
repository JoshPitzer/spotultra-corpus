---
plane: Fabric
spotultra_id: "593"
operation_id: Items_GetSnowflakeDatabaseDefinition
capability: databases/snowflake-database/get-definition
method: POST
path: /v1/workspaces/{workspaceId}/snowflakeDatabases/{snowflakeDatabaseId}/getDefinition
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 593 — Items_GetSnowflakeDatabaseDefinition

## Operation

POST `/v1/workspaces/{workspaceId}/snowflakeDatabases/{snowflakeDatabaseId}/getDefinition` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation returns the full public definition of a specific Snowflake Database item — its underlying structural content, expressed as a set of definition parts — rather than the item's summary properties returned by a plain get. It is issued as a POST because retrieving the definition can require processing on the server side, and this operation supports long-running operations: the server can return the definition immediately or accept the request and let the caller poll for completion.

## What it returns or changes

The response is a `SnowflakeDatabaseDefinitionResponse` containing a `definition` object made of a `format` and a `parts` array; each part has a `path`, a base64-encoded `payload`, and a `payloadType`. A 200 response returns the definition directly. A 202 response means the definition is still being retrieved; the response carries a `Location` header, an `x-ms-operation-id`, and a `Retry-After` value to track completion. The optional `format` query parameter selects the format the definition is returned in. This operation reads the item's definition; it does not modify the item.

## Who can call it and at what scope

Results are scoped to the single specified item within its workspace — caller-scoped, not tenant-wide. The caller must have read and write permissions for the Snowflake database. The required delegated scope is Item.ReadWrite.All. Both user identities and service principal / managed identities are supported.

## Limitations

The service enforces a rate limit and returns 429 Too Many Requests with a `Retry-After` header when exceeded. The operation may not be supported for a given item (OperationNotSupportedForItem is a common error code). No preview/beta or plan restrictions are stated.
