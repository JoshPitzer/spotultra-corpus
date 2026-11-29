---
plane: Fabric
spotultra_id: "393"
operation_id: Items_CreateKQLDatabase
capability: kql/kql-database/create
method: POST
path: /v1/workspaces/{workspaceId}/kqlDatabases
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 393 — Items_CreateKQLDatabase

## Use this when

- You need to provision a brand-new KQL database in a workspace to start ingesting or querying data.
- You want to create a KQL database pre-populated with a specific schema and tables from a definition, rather than starting empty.
- You need to set up a Shortcut database that mirrors a source database in an Azure Data Explorer cluster or another Eventhouse, including one in a different tenant, without copying the data.
- You want the new database created inside a specific folder of the workspace rather than at the workspace root.
- You need a new KQL database to be created with a sensitivity label applied at creation time.
- You're setting up a database tied to a particular parent eventhouse in the workspace.
