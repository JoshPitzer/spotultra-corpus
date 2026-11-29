---
plane: Fabric
spotultra_id: "176"
operation_id: Items_CreateCosmosDBDatabase
capability: databases/cosmos-db-database/create
method: POST
path: /v1/workspaces/{workspaceId}/cosmosDbDatabases
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 176 — Items_CreateCosmosDBDatabase

## Commonly confused with

### Fabric 175 — Items_ListCosmosDBDatabases

This sibling reads the set of Cosmos DB databases already in a workspace with a GET request, rather than creating a new one.

Choose Fabric 175 when: you want to see the Cosmos DB databases that already exist in a workspace.
Choose this operation when: you need to bring a new Cosmos DB database into existence in a workspace.

### Fabric 177 — Items_DeleteCosmosDBDatabase

This sibling removes an existing, already-identified Cosmos DB database by its item ID with a DELETE request, rather than creating one.

Choose Fabric 177 when: you already know which Cosmos DB database to remove and want it deleted.
Choose this operation when: you want to bring a new Cosmos DB database into existence.

### Fabric 178 — Items_GetCosmosDBDatabase

This sibling retrieves the properties of one existing, already-identified Cosmos DB database, rather than creating a new one.

Choose Fabric 178 when: you already have a Cosmos DB database's ID and want to read its properties.
Choose this operation when: the Cosmos DB database doesn't exist yet and needs to be created.

### Fabric 179 — Items_UpdateCosmosDBDatabase

This sibling changes the description of an existing, already-identified Cosmos DB database with a PATCH request, rather than creating a new one.

Choose Fabric 179 when: you have a Cosmos DB database's ID and want to change its description.
Choose this operation when: the Cosmos DB database doesn't exist yet and needs to be created.

### Fabric 180 — Items_GetCosmosDBDatabaseDefinition

This sibling retrieves the full public definition payload of an existing, already-identified Cosmos DB database, rather than creating a new one.

Choose Fabric 180 when: you already have a Cosmos DB database's ID and need its full structural definition.
Choose this operation when: the Cosmos DB database doesn't exist yet and needs to be created, optionally with a definition supplied up front.

### Fabric 181 — Items_UpdateCosmosDBDatabaseDefinition

This sibling overrides the full public definition payload of an existing, already-identified Cosmos DB database, rather than creating a new one.

Choose Fabric 181 when: you have a Cosmos DB database's ID and want to replace its structural definition.
Choose this operation when: the Cosmos DB database doesn't exist yet and needs to be created.
