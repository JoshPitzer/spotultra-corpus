---
plane: Fabric
spotultra_id: "890"
operation_id: Items_UpdatePostgreSQLDatabase
capability: databases/postgresql-database/update-postgre-sql-database
method: PATCH
path: /v1/workspaces/{workspaceId}/postgreSQLDatabases/{postgreSQLDatabaseId}
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 890 — Items_UpdatePostgreSQLDatabase

## Use this when

- I want to rename a PostgreSQL database item in a workspace.
- I want to add or change the description of a PostgreSQL database.
- A rename failed with `InvalidItemDisplayName` and I need to know the length rule.
