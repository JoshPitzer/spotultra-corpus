---
plane: Fabric
spotultra_id: "397"
operation_id: Items_GetKQLDatabaseDefinition
capability: kql/kql-database/get-definition
method: POST
path: /v1/workspaces/{workspaceId}/kqlDatabases/{kqlDatabaseId}/getDefinition
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 397 — Items_GetKQLDatabaseDefinition

## Operation

POST `/v1/workspaces/{workspaceId}/kqlDatabases/{kqlDatabaseId}/getDefinition` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation retrieves the full public definition of a specific KQL database, rather than just its basic properties. The definition is the database's content, expressed as a set of parts — for example a database-properties file describing the database type and parent eventhouse, and a KQL script defining tables, functions, and other database objects. This gives a complete, portable picture of what the database is configured to contain, beyond the metadata returned by a plain database lookup.

Retrieving a definition can take time for larger databases, so this operation supports long-running operation tracking rather than always returning the result synchronously.

## What it returns or changes

On synchronous success, the response is a `KQLDatabaseDefinitionResponse` containing a `definition` object whose `parts` array lists each definition file by its `path`, its base64-encoded `payload`, and its `payloadType`. When retrieval takes longer, the response instead indicates the request was accepted and is in progress, with a `Location` header and an `x-ms-operation-id` header to track and later fetch the result. Although this call reads content rather than changing the database's stored properties, it is issued as a POST because retrieving a definition can be a long-running operation. The optional `format` query parameter selects the format the definition is returned in.

## Who can call it and at what scope

The effect is scoped to the single specified item: the caller must have *read and write* permissions for that particular KQL database, not a tenant-wide permission. The required delegated scopes are KQLDatabase.ReadWrite.All or Item.ReadWrite.All. Supported identities are user, service principal, and managed identity.

## Limitations

Retrieving the definition can be a long-running operation, tracked via the `Location` and `x-ms-operation-id` response headers with a `Retry-After` interval. A 429 response includes its own `Retry-After` header. The `OperationNotSupportedForItem` error can occur if the operation isn't supported for the requested item.
