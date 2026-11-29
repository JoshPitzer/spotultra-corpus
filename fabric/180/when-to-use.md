---
plane: Fabric
spotultra_id: "180"
operation_id: Items_GetCosmosDBDatabaseDefinition
capability: databases/cosmos-db-database/get-definition
method: POST
path: /v1/workspaces/{workspaceId}/cosmosDbDatabases/{cosmosDbDatabaseId}/getDefinition
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 180 — Items_GetCosmosDBDatabaseDefinition

## Use this when

- You need the full structural definition of a specific Cosmos DB database — its containers, indexing policy, and partition key — not just its basic properties.
- You want to back up or export a Cosmos DB database's structure so it can be recreated or version-controlled elsewhere.
- You're comparing the structure of one Cosmos DB database against another and need the complete definition of the specific database to compare.
- You want to inspect a Cosmos DB database's structure before deciding whether to override it with a new definition.
- You're building tooling that needs to read a Cosmos DB database's full configuration payload programmatically.
