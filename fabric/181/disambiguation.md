---
plane: Fabric
spotultra_id: "181"
operation_id: Items_UpdateCosmosDBDatabaseDefinition
capability: databases/cosmos-db-database/update-definition
method: POST
path: /v1/workspaces/{workspaceId}/cosmosDbDatabases/{cosmosDbDatabaseId}/updateDefinition
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 181 — Items_UpdateCosmosDBDatabaseDefinition

## Commonly confused with

### Fabric 175 — Items_ListCosmosDBDatabases

This sibling returns the set of Cosmos DB databases in a workspace with basic item properties, rather than replacing one item's structural definition.

Choose Fabric 175 when: you want to see which Cosmos DB databases exist in a workspace, not change one's definition.
Choose this operation when: you have a Cosmos DB database's ID and want to replace its structural definition.

### Fabric 176 — Items_CreateCosmosDBDatabase

This sibling creates a brand-new Cosmos DB database with a POST request, rather than overriding an existing one's definition.

Choose Fabric 176 when: the Cosmos DB database doesn't exist yet and needs to be created.
Choose this operation when: you have a Cosmos DB database's ID and want to replace its structural definition.

### Fabric 177 — Items_DeleteCosmosDBDatabase

This sibling removes a specific, already-identified Cosmos DB database entirely, rather than replacing its definition.

Choose Fabric 177 when: you want the Cosmos DB database removed entirely.
Choose this operation when: you want to replace a Cosmos DB database's structural definition but keep the item.

### Fabric 178 — Items_GetCosmosDBDatabase

This sibling retrieves only the basic item properties of a Cosmos DB database, not its full structural definition, and does not change anything.

Choose Fabric 178 when: you want to read a Cosmos DB database's current properties without changing anything.
Choose this operation when: you want to replace a Cosmos DB database's structural definition.

### Fabric 179 — Items_UpdateCosmosDBDatabase

This sibling changes only a Cosmos DB database's description with a PATCH request, rather than replacing its full structural definition.

Choose Fabric 179 when: you only want to change a Cosmos DB database's description.
Choose this operation when: you want to replace a Cosmos DB database's structural definition (containers, indexing policy, partition key).

### Fabric 180 — Items_GetCosmosDBDatabaseDefinition

This sibling retrieves a Cosmos DB database's current structural definition, rather than replacing it.

Choose Fabric 180 when: you want to read a Cosmos DB database's current structural definition, not change it.
Choose this operation when: you want to replace a Cosmos DB database's structural definition.
