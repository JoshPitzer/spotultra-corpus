---
plane: Fabric
spotultra_id: "178"
operation_id: Items_GetCosmosDBDatabase
capability: databases/cosmos-db-database/get
method: GET
path: /v1/workspaces/{workspaceId}/cosmosDbDatabases/{cosmosDbDatabaseId}
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 178 — Items_GetCosmosDBDatabase

## Operation

GET `/v1/workspaces/{workspaceId}/cosmosDbDatabases/{cosmosDbDatabaseId}` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation returns the properties of one specific Cosmos DB database, identified by its item ID within a specified workspace. It is a read-only lookup for a single, already-known item — the caller supplies both the workspace ID and the Cosmos DB database's own ID, and the response describes just that one item.

## What it returns or changes

The response is a `CosmosDBDatabase` object carrying the item's ID, display name, description, item type, workspace ID, folder ID, applied tags, default identity, sensitivity label, and Cosmos DB database-specific properties: `serverFqdn` (the server's fully qualified domain name) and `databaseName` (set automatically from the display name at creation and read-only afterward). Nothing about tenant state changes — this is a read-only call.

## Who can call it and at what scope

The result is scoped to the single named Cosmos DB database, not tenant-wide or even workspace-wide by default: the caller must have *read* permissions for that specific Cosmos DB database. The required delegated scope is `Item.Read.All` or `Item.ReadWrite.All`. The API supports both user identities and service principal / managed identity callers.

## Limitations

If the specified item isn't found, the call fails with `ItemNotFound`. The service enforces a rate limit; when exceeded, a 429 response is returned with a `Retry-After` header. No other limitations are stated.
