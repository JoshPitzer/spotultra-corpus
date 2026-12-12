---
plane: Fabric
spotultra_id: "875"
operation_id: Items_ListPostgreSQLDatabases
capability: databases/postgresql-database/list-postgre-sql-databases
method: GET
path: /v1/workspaces/{workspaceId}/postgreSQLDatabases
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 875 — Items_ListPostgreSQLDatabases

## Use this when

- I want to see every PostgreSQL database in a workspace.
- I need a PostgreSQL database's item ID but only know its display name.
- I want the server host names and database names of all PostgreSQL databases in a workspace for a connection inventory.
- I want only the PostgreSQL databases in one folder.
