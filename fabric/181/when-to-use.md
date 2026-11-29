---
plane: Fabric
spotultra_id: "181"
operation_id: Items_UpdateCosmosDBDatabaseDefinition
capability: databases/cosmos-db-database/update-definition
method: POST
path: /v1/workspaces/{workspaceId}/cosmosDbDatabases/{cosmosDbDatabaseId}/updateDefinition
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 181 — Items_UpdateCosmosDBDatabaseDefinition

## Use this when

- You have a new or revised structural definition for a Cosmos DB database and want to apply it, replacing what's there now.
- You're restoring a Cosmos DB database's structure from a saved definition, for example after an unwanted change.
- You maintain a Cosmos DB database's definition as source-controlled configuration and want to push an updated version to the live item.
- You need to change a Cosmos DB database's containers, indexing policy, or partition key configuration as a whole rather than through individual property edits.
- You're synchronizing a Cosmos DB database's structure across environments by pushing the same definition to each.
