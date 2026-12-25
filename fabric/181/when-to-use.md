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

- You have new containers or revised container settings for a Cosmos DB database and want to apply them.
- You're bringing back containers or container settings from a saved definition.
- You maintain a Cosmos DB database's definition as source-controlled configuration and want to push an updated version to the live item.
- You need to change the indexing policy or other settings of several containers in one call.
- You're bringing the same containers and settings to several environments by pushing one definition to each.
