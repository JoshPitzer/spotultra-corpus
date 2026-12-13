---
plane: Fabric
spotultra_id: "904"
operation_id: Items_UpdatePostgreSQLDatabaseDefinition
capability: databases/postgresql-database/update-postgre-sql-database-definition
method: POST
path: /v1/workspaces/{workspaceId}/postgreSQLDatabases/{postgreSQLDatabaseId}/updateDefinition
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 904 — Items_UpdatePostgreSQLDatabaseDefinition

## Commonly confused with

### Fabric 903 — Items_GetPostgreSQLDatabaseDefinition

fabric/903 reads the current schema; this operation replaces it.

Choose Fabric 903 when: you want to export or inspect the schema.

### Fabric 890 — Items_UpdatePostgreSQLDatabase

fabric/890 changes only the display name and description; this operation changes the schema.

Choose Fabric 890 when: only the name or description should change.

### Fabric 383 — Items_UpdateItemDefinition

fabric/383 is the generic update definition for any item type; this operation is the PostgreSQL database route.

Choose Fabric 383 when: you are updating definitions of several item types generically.

### Fabric 627 — Items_UpdateSQLDatabasesDefinition

fabric/627 updates the definition of a Fabric SQL database, a different item type.

Choose Fabric 627 when: the item is a SQL database.
