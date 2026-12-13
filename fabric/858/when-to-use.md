---
plane: Fabric
spotultra_id: "858"
operation_id: Items_DeletePostgreSQLDatabase
capability: databases/postgresql-database/delete-postgre-sql-database
method: DELETE
path: /v1/workspaces/{workspaceId}/postgreSQLDatabases/{postgreSQLDatabaseId}
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 858 — Items_DeletePostgreSQLDatabase

## Use this when

- I want to remove a PostgreSQL database I no longer need from a workspace.
- I am cleaning up test or temporary PostgreSQL databases created by a script.
- I want to delete a PostgreSQL database and understand that it cannot be recovered afterwards.
