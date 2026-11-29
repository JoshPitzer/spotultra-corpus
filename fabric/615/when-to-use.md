---
plane: Fabric
spotultra_id: "615"
operation_id: Items_ListSQLDatabases
capability: sql/sql-database/list
method: GET
path: /v1/workspaces/{workspaceId}/sqlDatabases
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 615 — Items_ListSQLDatabases

## Use this when

- You want to see every SQL database that exists in a workspace.
- You need to find a SQL database's ID before you can get, update, delete, or otherwise act on it.
- You're building an inventory or dashboard of the SQL databases across a workspace.
- You want each database's connection string, server name, and database name without opening every item individually.
- You need to check which databases in a workspace already have a sensitivity label applied.
- You want to confirm a SQL database you just created now appears in the workspace's listing.
- You need to page through a large number of SQL databases in one workspace.
