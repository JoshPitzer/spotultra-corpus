---
plane: Fabric
spotultra_id: "178"
operation_id: Items_GetCosmosDBDatabase
capability: databases/cosmos-db-database/get
method: GET
path: /v1/workspaces/{workspaceId}/cosmosDbDatabases/{cosmosDbDatabaseId}
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 178 — Items_GetCosmosDBDatabase

## Commonly confused with

### Fabric 175 — Items_ListCosmosDBDatabases

This sibling returns every Cosmos DB database in a workspace (or folder), rather than the properties of one specific, already-identified item.

Choose Fabric 175 when: you don't have a specific database ID yet, or you want the full set for a workspace or folder.
Choose this operation when: you already have a Cosmos DB database's ID and want only that item's properties.

### Fabric 176 — Items_CreateCosmosDBDatabase

This sibling creates a brand-new Cosmos DB database with a POST request, rather than reading an existing one's properties.

Choose Fabric 176 when: the Cosmos DB database doesn't exist yet and needs to be created.
Choose this operation when: you already have a Cosmos DB database's ID and want to read its properties.

### Fabric 177 — Items_DeleteCosmosDBDatabase

This sibling removes a specific, already-identified Cosmos DB database with a DELETE request, rather than reading its properties.

Choose Fabric 177 when: you want the Cosmos DB database removed.
Choose this operation when: you want to read a Cosmos DB database's properties without changing anything.

### Fabric 179 — Items_UpdateCosmosDBDatabase

This sibling changes the description of a specific, already-identified Cosmos DB database with a PATCH request, rather than only reading its properties.

Choose Fabric 179 when: you have a Cosmos DB database's ID and want to change its description.
Choose this operation when: you want to read a Cosmos DB database's current properties without changing anything.

### Fabric 180 — Items_GetCosmosDBDatabaseDefinition

This sibling retrieves the full structural definition payload (containers, indexing policy, partition key) of a specific Cosmos DB database, rather than its basic item properties.

Choose Fabric 180 when: you need a Cosmos DB database's full structural definition, not just its basic properties.
Choose this operation when: you want the item's basic properties — display name, description, server FQDN, database name — not its full structural definition.

### Fabric 181 — Items_UpdateCosmosDBDatabaseDefinition

This sibling overrides the full structural definition payload of a specific, already-identified Cosmos DB database, rather than reading its properties.

Choose Fabric 181 when: you want to replace a Cosmos DB database's structural definition.
Choose this operation when: you want to read a Cosmos DB database's current properties without changing anything.
