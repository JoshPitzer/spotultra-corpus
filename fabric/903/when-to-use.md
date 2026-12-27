---
plane: Fabric
spotultra_id: "903"
operation_id: Items_GetPostgreSQLDatabaseDefinition
capability: databases/postgresql-database/get-postgre-sql-database-definition
method: POST
path: /v1/workspaces/{workspaceId}/postgreSQLDatabases/{postgreSQLDatabaseId}/getDefinition
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 903 — Items_GetPostgreSQLDatabaseDefinition

## Use this when

- I want to export a PostgreSQL database's schema to keep in source control.
- I want to copy a PostgreSQL database's schema to another workspace.
- I want to compare the schema of two PostgreSQL databases.
- I want the current schema before editing it and writing it back.
