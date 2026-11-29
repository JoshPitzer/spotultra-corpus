---
plane: Fabric
spotultra_id: "181"
operation_id: Items_UpdateCosmosDBDatabaseDefinition
capability: databases/cosmos-db-database/update-definition
method: POST
path: /v1/workspaces/{workspaceId}/cosmosDbDatabases/{cosmosDbDatabaseId}/updateDefinition
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 181 — Items_UpdateCosmosDBDatabaseDefinition

## Operation

POST `/v1/workspaces/{workspaceId}/cosmosDbDatabases/{cosmosDbDatabaseId}/updateDefinition` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation overrides the full public definition of one specific, already-identified Cosmos DB database — replacing its containers, indexing policy, partition key, and related structural configuration with the definition supplied in the request. The definition is submitted as a set of parts, each with a path, a payload, and a payload type. Optionally, when `updateMetadata` is set to true and a `.platform` file is included in the supplied definition parts, the item's metadata is updated from that file's contents — though the Cosmos DB database item type does not support renaming through this mechanism. Because applying a new definition can take time, this operation is a long-running operation: it may complete immediately or return an in-progress response the caller tracks to completion. Updating the definition does not affect the item's sensitivity label.

## What it returns or changes

This is a write operation: it replaces the target Cosmos DB database's structural definition with the one supplied. On immediate success the response confirms completion with no body; if applying the definition takes longer, the response indicates the update is in progress and provides a `Location` URL, an `x-ms-operation-id`, and a `Retry-After` interval for polling until the update finishes. The item's sensitivity label is left untouched regardless of the definition change.

## Who can call it and at what scope

The effect is scoped to the single named Cosmos DB database, not tenant-wide: the caller must have *read and write* permissions for that specific Cosmos DB database. The required delegated scope is `Item.ReadWrite.All`. The API supports both user identities and service principal / managed identity callers.

## Limitations

If the operation isn't supported for the requested item, the call fails with `OperationNotSupportedForItem`; a malformed payload fails with `CorruptedPayload`. The Cosmos DB database item type does not support renaming via the `.platform` file mechanism. The service enforces a rate limit; when exceeded, a 429 response is returned with a `Retry-After` header.
