---
plane: Fabric
spotultra_id: "175"
operation_id: Items_ListCosmosDBDatabases
capability: databases/cosmos-db-database/list
method: GET
path: /v1/workspaces/{workspaceId}/cosmosDbDatabases
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 175 — Items_ListCosmosDBDatabases

## Commonly confused with

### Fabric 176 — Items_CreateCosmosDBDatabase

This sibling creates a brand-new Cosmos DB database in a workspace with a POST request, rather than reading what already exists.

Choose Fabric 176 when: you need to bring a new Cosmos DB database into existence in a workspace.
Choose this operation when: you want to see the Cosmos DB databases that already exist in a workspace.

### Fabric 177 — Items_DeleteCosmosDBDatabase

This sibling removes one specific, already-identified Cosmos DB database by its item ID with a DELETE request, rather than reading the set of databases.

Choose Fabric 177 when: you already know which Cosmos DB database to remove and want it deleted.
Choose this operation when: you want to see which Cosmos DB databases exist, not remove any of them.

### Fabric 178 — Items_GetCosmosDBDatabase

This sibling retrieves the properties of one specific Cosmos DB database identified by its item ID, rather than returning the full set for a workspace.

Choose Fabric 178 when: you already have a Cosmos DB database's ID and want only that item's properties.
Choose this operation when: you don't have a specific database ID yet, or you want the whole set for a workspace or folder.

### Fabric 179 — Items_UpdateCosmosDBDatabase

This sibling changes the description of one specific, already-identified Cosmos DB database with a PATCH request, rather than reading the set of databases.

Choose Fabric 179 when: you have a Cosmos DB database's ID and want to change its description.
Choose this operation when: you want to see what Cosmos DB databases exist, not modify one.

### Fabric 180 — Items_GetCosmosDBDatabaseDefinition

This sibling retrieves the full public definition payload (containers, indexing policy, partition key, and related structure) of one specific Cosmos DB database, rather than a workspace-level list of items.

Choose Fabric 180 when: you already have a Cosmos DB database's ID and need its full structural definition.
Choose this operation when: you want to discover which Cosmos DB databases exist in a workspace, not retrieve one item's definition.

### Fabric 181 — Items_UpdateCosmosDBDatabaseDefinition

This sibling overrides the full public definition payload of one specific, already-identified Cosmos DB database, rather than reading the set of databases in a workspace.

Choose Fabric 181 when: you have a Cosmos DB database's ID and want to replace its structural definition.
Choose this operation when: you want to see which Cosmos DB databases exist in a workspace, not change one's definition.
