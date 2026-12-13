---
plane: Fabric
spotultra_id: "890"
operation_id: Items_UpdatePostgreSQLDatabase
capability: databases/postgresql-database/update-postgre-sql-database
method: PATCH
path: /v1/workspaces/{workspaceId}/postgreSQLDatabases/{postgreSQLDatabaseId}
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 890 — Items_UpdatePostgreSQLDatabase

## Commonly confused with

### Fabric 904 — Items_UpdatePostgreSQLDatabaseDefinition

fabric/904 replaces the database's authored schema; this operation only changes its name and description.

Choose Fabric 904 when: the schema should change.

### Fabric 351 — Items_UpdateItem

fabric/351 is the generic item update for any item type; this operation is the PostgreSQL database route.

Choose Fabric 351 when: you are updating items of several types generically.

### Fabric 620 — Items_UpdateSQLDatabase

fabric/620 updates a Fabric SQL database, a different item type.

Choose Fabric 620 when: the item is a SQL database.
