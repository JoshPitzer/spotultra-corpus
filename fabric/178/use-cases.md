---
plane: Fabric
spotultra_id: "178"
operation_id: Items_GetCosmosDBDatabase
capability: databases/cosmos-db-database/get
method: GET
path: /v1/workspaces/{workspaceId}/cosmosDbDatabases/{cosmosDbDatabaseId}
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 178 — Items_GetCosmosDBDatabase

## 1. Looking up a database's connection address

A developer has a Cosmos DB database's item ID from an earlier step and needs its server FQDN to connect an application to it. Getting the item by ID returns the `serverFqdn` property needed to configure the connection.

## 2. Confirming a database's current description

Someone wants to double-check the description currently set on a specific Cosmos DB database before deciding whether it needs updating. Getting the item by ID returns its current description alongside its other properties.

## 3. Verifying a database still exists

An automated process holds a Cosmos DB database's ID from a prior run and needs to confirm the item is still present before proceeding. Getting the item by ID either returns its properties, confirming it exists, or fails with an item-not-found error if it doesn't.
