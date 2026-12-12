---
plane: Fabric
spotultra_id: "876"
operation_id: Items_GetPostgreSQLDatabase
capability: databases/postgresql-database/get-postgre-sql-database
method: GET
path: /v1/workspaces/{workspaceId}/postgreSQLDatabases/{postgreSQLDatabaseId}
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 876 — Items_GetPostgreSQLDatabase

## Use this when

- I want the server host name and database name of a PostgreSQL database so I can connect a client to it.
- I want to check a PostgreSQL database's display name, description, folder or sensitivity label.
- I want to confirm a PostgreSQL database exists after creating it.
- I need a database's `logicalId` to match it with its copy in another workspace.
