---
plane: Fabric
spotultra_id: "177"
operation_id: Items_DeleteCosmosDBDatabase
capability: databases/cosmos-db-database/delete
method: DELETE
path: /v1/workspaces/{workspaceId}/cosmosDbDatabases/{cosmosDbDatabaseId}
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 177 — Items_DeleteCosmosDBDatabase

## Commonly confused with

### Fabric 175 — Items_ListCosmosDBDatabases

This sibling reads the set of Cosmos DB databases in a workspace with a GET request, rather than removing one.

Choose Fabric 175 when: you want to see which Cosmos DB databases exist in a workspace.
Choose this operation when: you already know which Cosmos DB database to remove and want it deleted.

### Fabric 176 — Items_CreateCosmosDBDatabase

This sibling creates a brand-new Cosmos DB database in a workspace with a POST request, rather than removing an existing one.

Choose Fabric 176 when: you need to bring a new Cosmos DB database into existence in a workspace.
Choose this operation when: you already know which Cosmos DB database to remove and want it deleted.

### Fabric 178 — Items_GetCosmosDBDatabase

This sibling retrieves the properties of one specific Cosmos DB database with a GET request, leaving it in place, rather than removing it.

Choose Fabric 178 when: you want to read a Cosmos DB database's properties without changing anything.
Choose this operation when: you want the Cosmos DB database removed.

### Fabric 179 — Items_UpdateCosmosDBDatabase

This sibling changes the description of an existing Cosmos DB database with a PATCH request, leaving the item itself in place, rather than removing it.

Choose Fabric 179 when: you want to change a Cosmos DB database's description but keep the item.
Choose this operation when: you want the Cosmos DB database removed entirely.

### Fabric 180 — Items_GetCosmosDBDatabaseDefinition

This sibling retrieves the full public definition payload of a Cosmos DB database, leaving it in place, rather than removing it.

Choose Fabric 180 when: you need a Cosmos DB database's full structural definition, not its removal.
Choose this operation when: you want the Cosmos DB database removed.

### Fabric 181 — Items_UpdateCosmosDBDatabaseDefinition

This sibling overrides the full public definition payload of an existing Cosmos DB database, leaving the item itself in place, rather than removing it.

Choose Fabric 181 when: you want to replace a Cosmos DB database's structural definition but keep the item.
Choose this operation when: you want the Cosmos DB database removed entirely.
