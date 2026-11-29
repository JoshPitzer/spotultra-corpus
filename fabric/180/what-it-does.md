---
plane: Fabric
spotultra_id: "180"
operation_id: Items_GetCosmosDBDatabaseDefinition
capability: databases/cosmos-db-database/get-definition
method: POST
path: /v1/workspaces/{workspaceId}/cosmosDbDatabases/{cosmosDbDatabaseId}/getDefinition
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 180 — Items_GetCosmosDBDatabaseDefinition

## Operation

POST `/v1/workspaces/{workspaceId}/cosmosDbDatabases/{cosmosDbDatabaseId}/getDefinition` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation returns the full public definition of one specific, already-identified Cosmos DB database — the structural payload describing its containers, indexing policy, partition key, and related configuration — rather than the item's basic properties (display name, description, and so on). The definition comes back as a set of parts, each with a path, a payload, and a payload type (such as base64-encoded inline content); an optional `format` parameter controls the format the definition is returned in. The sensitivity label is explicitly not part of the returned definition. Because assembling the definition can take time, this operation is a long-running operation: it may return immediately or return an in-progress response the caller tracks to completion.

## What it returns or changes

Although invoked with POST, this call is a read of the item's structural definition rather than a change to it: it returns a `definition` object with a `parts` array describing the Cosmos DB database's public structure. On success it returns the definition immediately, or, if retrieval takes longer, an in-progress response with a `Location` URL, an `x-ms-operation-id`, and a `Retry-After` interval to poll until the definition is ready.

## Who can call it and at what scope

The result is scoped to the single named Cosmos DB database, not tenant-wide: the caller must have *read and write* permissions for that specific Cosmos DB database. The required delegated scope is `Item.ReadWrite.All`. The API supports both user identities and service principal / managed identity callers.

## Limitations

This API is blocked for a notebook with an encrypted sensitivity label. If the operation isn't supported for the requested item, the call fails with `OperationNotSupportedForItem`. The service enforces a rate limit; when exceeded, a 429 response is returned with a `Retry-After` header.
