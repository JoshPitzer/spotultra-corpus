---
plane: Fabric
spotultra_id: "627"
operation_id: Items_UpdateSQLDatabasesDefinition
capability: sql/sql-database/update-definition
method: POST
path: /v1/workspaces/{workspaceId}/sqlDatabases/{sqlDatabaseId}/updateDefinition
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 627 — Items_UpdateSQLDatabasesDefinition

## Use this when

- A SQL database's schema needs to be replaced with a new dacpac or sqlproj definition.
- You've made schema changes elsewhere and need to push that definition into a Fabric SQL database.
- You want to redeploy a database's schema as part of a deployment or promotion process.
- A database's definition needs to be overwritten to bring it back in line with source control.
- You want the item's Fabric metadata refreshed from a `.platform` file at the same time its definition is updated.
