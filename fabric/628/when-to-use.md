---
plane: Fabric
spotultra_id: "628"
operation_id: Items_ListSQLEndpoints
capability: sql/sql-endpoint/list
method: GET
path: /v1/workspaces/{workspaceId}/sqlEndpoints
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 628 — Items_ListSQLEndpoints

## Use this when

- You need to see every SQL endpoint that currently exists in a workspace.
- You're building an inventory of the SQL endpoints available in a workspace, without knowing their IDs ahead of time.
- You want to check a SQL endpoint's display name or description before looking up its connection string or refreshing its tables.
- You need to narrow the listing to a specific folder within a workspace, either just that folder or including its nested folders.
- You're paging through a workspace with a large number of SQL endpoints and need to retrieve results in batches using a continuation token.
- You want a lightweight, read-only view of the SQL endpoints in a workspace, including each one's ID, display name, and description.
