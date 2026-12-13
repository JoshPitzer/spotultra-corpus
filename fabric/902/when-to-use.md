---
plane: Fabric
spotultra_id: "902"
operation_id: Items_CreatePostgreSQLDatabase
capability: databases/postgresql-database/create-postgre-sql-database
method: POST
path: /v1/workspaces/{workspaceId}/postgreSQLDatabases
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 902 — Items_CreatePostgreSQLDatabase

## Use this when

- I want to create a new PostgreSQL database in a Fabric workspace.
- I have a `pgschema` definition from another workspace or from source control and want a database created with that schema.
- I am provisioning PostgreSQL databases by script, for example per developer or per test run.
