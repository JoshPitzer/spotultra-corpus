---
plane: Fabric
spotultra_id: "594"
operation_id: Items_UpdateSnowflakeDatabaseDefinition
capability: databases/snowflake-database/update-definition
method: POST
path: /v1/workspaces/{workspaceId}/snowflakeDatabases/{snowflakeDatabaseId}/updateDefinition
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 594 — Items_UpdateSnowflakeDatabaseDefinition

## Operation

POST `/v1/workspaces/{workspaceId}/snowflakeDatabases/{snowflakeDatabaseId}/updateDefinition` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation sends a new definition to an existing Snowflake Database item. Its spec says that it overrides the stored definition, but in tests without a Snowflake connection every update reported success and changed nothing. Read the item back with fabric/593 after an update. It is issued as a POST because applying a new definition can require processing on the server side, and this operation supports long-running operations: the server can complete the update immediately or accept the request and let the caller poll for completion.

## What it returns or changes

The request body supplies a `definition` object, which consists of a `format` and a `parts` array, each part carrying a `path`, a base64-encoded `payload`, and a `payloadType`. A 200 response means Fabric accepted the update, not that the item changed; a 202 response means the update is still in progress, with `Location`, `x-ms-operation-id`, and `Retry-After` headers for tracking. This operation does not change the item's display name or description.

## Who can call it and at what scope

This is a write that changes state scoped to the single specified item within its workspace — it is caller-scoped, not tenant-wide. The caller must have read and write permissions for the Snowflake database. The required delegated scope is Item.ReadWrite.All. Both user identities and service principal / managed identities are supported.

## Limitations

The service enforces a rate limit and returns 429 Too Many Requests with a `Retry-After` header when exceeded. The operation may not be supported for a given item (OperationNotSupportedForItem), and the supplied payload must be well-formed (CorruptedPayload is a common error code otherwise). No preview/beta or plan restrictions are stated.
