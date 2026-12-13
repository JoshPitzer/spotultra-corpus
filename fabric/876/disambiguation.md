---
plane: Fabric
spotultra_id: "876"
operation_id: Items_GetPostgreSQLDatabase
capability: databases/postgresql-database/get-postgre-sql-database
method: GET
path: /v1/workspaces/{workspaceId}/postgreSQLDatabases/{postgreSQLDatabaseId}
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 876 — Items_GetPostgreSQLDatabase

## Commonly confused with

### Fabric 875 — Items_ListPostgreSQLDatabases

fabric/875 lists all PostgreSQL databases in a workspace; this operation returns one by ID.

Choose Fabric 875 when: you do not know the item ID yet.

### Fabric 903 — Items_GetPostgreSQLDatabaseDefinition

fabric/903 returns the database's authored schema as a definition; this operation returns item properties and connection details.

Choose Fabric 903 when: you need the schema.

### Fabric 350 — Items_GetItem

fabric/350 is the generic get item for any item type and does not return the PostgreSQL connection properties; this operation does.

Choose Fabric 350 when: you are reading items of several types generically.

### Fabric 619 — Items_GetSQLDatabase

fabric/619 reads a Fabric SQL database, a different item type.

Choose Fabric 619 when: the item is a SQL database.
