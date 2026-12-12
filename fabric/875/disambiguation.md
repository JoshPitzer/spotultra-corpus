---
plane: Fabric
spotultra_id: "875"
operation_id: Items_ListPostgreSQLDatabases
capability: databases/postgresql-database/list-postgre-sql-databases
method: GET
path: /v1/workspaces/{workspaceId}/postgreSQLDatabases
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 875 — Items_ListPostgreSQLDatabases

## Commonly confused with

### Fabric 876 — Items_GetPostgreSQLDatabase

fabric/876 returns one PostgreSQL database by ID; this operation lists all of them in the workspace.

Choose Fabric 876 when: you already have the database's item ID.

### Fabric 343 — Items_ListItems

fabric/343 lists items of every type in a workspace (and can filter by type); this operation returns only PostgreSQL databases, with their `serverFqdn` and `databaseName`.

Choose Fabric 343 when: you want items of several types.

### Fabric 615 — Items_ListSQLDatabases

fabric/615 lists Fabric SQL databases, a different item type.

Choose Fabric 615 when: you want SQL databases.

### Fabric 175 — Items_ListCosmosDBDatabases

fabric/175 lists Cosmos DB database items.

Choose Fabric 175 when: you want Cosmos DB databases.
