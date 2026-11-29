---
plane: Fabric
spotultra_id: "179"
operation_id: Items_UpdateCosmosDBDatabase
capability: databases/cosmos-db-database/update
method: PATCH
path: /v1/workspaces/{workspaceId}/cosmosDbDatabases/{cosmosDbDatabaseId}
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 179 — Items_UpdateCosmosDBDatabase

## Commonly confused with

### Fabric 175 — Items_ListCosmosDBDatabases

This sibling reads the set of Cosmos DB databases in a workspace with a GET request, rather than changing one item's description.

Choose Fabric 175 when: you want to see which Cosmos DB databases exist in a workspace.
Choose this operation when: you have a Cosmos DB database's ID and want to change its description.

### Fabric 176 — Items_CreateCosmosDBDatabase

This sibling creates a brand-new Cosmos DB database with a POST request, rather than modifying an existing one.

Choose Fabric 176 when: the Cosmos DB database doesn't exist yet and needs to be created.
Choose this operation when: you have a Cosmos DB database's ID and want to change its description.

### Fabric 177 — Items_DeleteCosmosDBDatabase

This sibling removes a specific, already-identified Cosmos DB database with a DELETE request, rather than changing its description.

Choose Fabric 177 when: you want the Cosmos DB database removed entirely.
Choose this operation when: you want to change a Cosmos DB database's description but keep the item.

### Fabric 178 — Items_GetCosmosDBDatabase

This sibling only reads a specific Cosmos DB database's properties with a GET request, without changing them.

Choose Fabric 178 when: you want to read a Cosmos DB database's current properties without changing anything.
Choose this operation when: you have a Cosmos DB database's ID and want to change its description.

### Fabric 180 — Items_GetCosmosDBDatabaseDefinition

This sibling retrieves the full structural definition payload of a specific Cosmos DB database, rather than changing its basic description property.

Choose Fabric 180 when: you need a Cosmos DB database's full structural definition, not to change its description.
Choose this operation when: you want to change a Cosmos DB database's description.

### Fabric 181 — Items_UpdateCosmosDBDatabaseDefinition

This sibling overrides the full structural definition payload of a specific Cosmos DB database, rather than changing only its description.

Choose Fabric 181 when: you want to replace a Cosmos DB database's structural definition (containers, indexing policy, partition key).
Choose this operation when: you only want to change a Cosmos DB database's description.
