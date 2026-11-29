---
plane: Fabric
spotultra_id: "178"
operation_id: Items_GetCosmosDBDatabase
capability: databases/cosmos-db-database/get
method: GET
path: /v1/workspaces/{workspaceId}/cosmosDbDatabases/{cosmosDbDatabaseId}
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 178 — Items_GetCosmosDBDatabase

## Use this when

- You already know a Cosmos DB database's item ID and want to see its current properties.
- You need to check a specific Cosmos DB database's server address before connecting to it.
- You want to confirm a specific Cosmos DB database's display name, description, or sensitivity label.
- You're verifying that a specific Cosmos DB database still exists and is reachable.
- You need the details of one particular Cosmos DB database without pulling the whole workspace's list of items.
