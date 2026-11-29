---
plane: Fabric
spotultra_id: "180"
operation_id: Items_GetCosmosDBDatabaseDefinition
capability: databases/cosmos-db-database/get-definition
method: POST
path: /v1/workspaces/{workspaceId}/cosmosDbDatabases/{cosmosDbDatabaseId}/getDefinition
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 180 — Items_GetCosmosDBDatabaseDefinition

## Commonly confused with

### Fabric 175 — Items_ListCosmosDBDatabases

This sibling returns the set of Cosmos DB databases in a workspace with basic item properties, rather than one item's full structural definition.

Choose Fabric 175 when: you want to discover which Cosmos DB databases exist in a workspace, not retrieve one item's definition.
Choose this operation when: you already have a Cosmos DB database's ID and need its full structural definition.

### Fabric 176 — Items_CreateCosmosDBDatabase

This sibling creates a brand-new Cosmos DB database with a POST request, rather than reading an existing one's definition.

Choose Fabric 176 when: the Cosmos DB database doesn't exist yet and needs to be created, optionally with a definition supplied up front.
Choose this operation when: you already have a Cosmos DB database's ID and need its full structural definition.

### Fabric 177 — Items_DeleteCosmosDBDatabase

This sibling removes a specific, already-identified Cosmos DB database entirely, rather than reading its definition.

Choose Fabric 177 when: you want the Cosmos DB database removed.
Choose this operation when: you need a Cosmos DB database's full structural definition, not its removal.

### Fabric 178 — Items_GetCosmosDBDatabase

This sibling retrieves only the basic item properties (display name, description, server FQDN, database name) of a Cosmos DB database, not its full structural definition.

Choose Fabric 178 when: you want the item's basic properties, not its full structural definition.
Choose this operation when: you need a Cosmos DB database's full structural definition, not just its basic properties.

### Fabric 179 — Items_UpdateCosmosDBDatabase

This sibling changes a Cosmos DB database's description with a PATCH request, rather than reading its structural definition.

Choose Fabric 179 when: you want to change a Cosmos DB database's description.
Choose this operation when: you need a Cosmos DB database's full structural definition, not to change its description.

### Fabric 181 — Items_UpdateCosmosDBDatabaseDefinition

This sibling overrides the full structural definition payload of a Cosmos DB database, rather than reading it.

Choose Fabric 181 when: you want to replace a Cosmos DB database's structural definition.
Choose this operation when: you want to read a Cosmos DB database's current structural definition, not change it.
