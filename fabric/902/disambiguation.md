---
plane: Fabric
spotultra_id: "902"
operation_id: Items_CreatePostgreSQLDatabase
capability: databases/postgresql-database/create-postgre-sql-database
method: POST
path: /v1/workspaces/{workspaceId}/postgreSQLDatabases
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 902 — Items_CreatePostgreSQLDatabase

## Commonly confused with

### Fabric 904 — Items_UpdatePostgreSQLDatabaseDefinition

fabric/904 replaces the schema of an existing PostgreSQL database; this operation creates a new one.

Choose Fabric 904 when: the database already exists and only its schema should change.

### Fabric 344 — Items_CreateItem

fabric/344 is the generic item create for any item type; this operation is the PostgreSQL database route.

Choose Fabric 344 when: you are creating items of several types generically.

### Fabric 616 — Items_CreateSQLDatabase

fabric/616 creates a Fabric SQL database, a different item type.

Choose Fabric 616 when: you want a SQL database.

### Fabric 176 — Items_CreateCosmosDBDatabase

fabric/176 creates a Cosmos DB database item.

Choose Fabric 176 when: you want a Cosmos DB database.
