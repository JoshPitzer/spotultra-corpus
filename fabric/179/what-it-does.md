---
plane: Fabric
spotultra_id: "179"
operation_id: Items_UpdateCosmosDBDatabase
capability: databases/cosmos-db-database/update
method: PATCH
path: /v1/workspaces/{workspaceId}/cosmosDbDatabases/{cosmosDbDatabaseId}
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 179 — Items_UpdateCosmosDBDatabase

## Operation

PATCH `/v1/workspaces/{workspaceId}/cosmosDbDatabases/{cosmosDbDatabaseId}` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation updates the properties of one specific, already-identified Cosmos DB database. The only property it changes is the description, supplied in the request body; the caller identifies the target item by its workspace ID and its own Cosmos DB database ID.

## What it returns or changes

This is a write operation: it sets a new description (up to 256 characters) on the target Cosmos DB database. On success it returns the updated `CosmosDBDatabase` object, reflecting the new description alongside the item's other properties (display name, type, workspace ID, and Cosmos DB database properties such as `databaseName`, which is read-only and not affected by this call).

## Who can call it and at what scope

The effect is scoped to the single named Cosmos DB database, not tenant-wide: the caller must have *read and write* permissions for that specific Cosmos DB database. The required delegated scope is `Item.ReadWrite.All`. The API supports both user identities and service principal / managed identity callers.

## Limitations

The description is limited to 256 characters. If the specified item isn't found, the call fails with `ItemNotFound`; an invalid update request fails with `InvalidRequest`. The service enforces a rate limit; when exceeded, a 429 response is returned with a `Retry-After` header.
