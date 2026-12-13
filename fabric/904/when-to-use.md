---
plane: Fabric
spotultra_id: "904"
operation_id: Items_UpdatePostgreSQLDatabaseDefinition
capability: databases/postgresql-database/update-postgre-sql-database-definition
method: POST
path: /v1/workspaces/{workspaceId}/postgreSQLDatabases/{postgreSQLDatabaseId}/updateDefinition
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 904 — Items_UpdatePostgreSQLDatabaseDefinition

## Use this when

- I want to apply a schema change, such as a new table or column, to a PostgreSQL database from a `pgschema` definition.
- I want to deploy the schema kept in source control to an existing PostgreSQL database.
- An update failed with `RequiredOptionsMissing` and I need to know what consent it wants.
- I want to rename a database from its `.platform` part while applying its schema.
