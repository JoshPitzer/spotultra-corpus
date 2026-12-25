---
plane: Fabric
spotultra_id: "903"
operation_id: Items_GetPostgreSQLDatabaseDefinition
capability: databases/postgresql-database/get-postgre-sql-database-definition
method: POST
path: /v1/workspaces/{workspaceId}/postgreSQLDatabases/{postgreSQLDatabaseId}/getDefinition
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 903 — Items_GetPostgreSQLDatabaseDefinition

## Commonly confused with

### Fabric 876 — Items_GetPostgreSQLDatabase

fabric/876 returns item properties and connection details; this operation returns the authored schema.

Choose Fabric 876 when: you only need the database's name, folder or connection host.

### Fabric 904 — Items_UpdatePostgreSQLDatabaseDefinition

fabric/904 applies a schema to the database; this operation reads it.

Choose Fabric 904 when: you want to change the schema.

### Fabric 365 — Items_GetItemDefinition

fabric/365 is the generic get definition for any item type; this operation is the PostgreSQL database route.

Choose Fabric 365 when: you are exporting items of several types generically.

### Fabric 621 — Items_GetSQLDatabaseDefinition

fabric/621 exports the definition of a Fabric SQL database, a different item type.

Choose Fabric 621 when: the item is a SQL database.
