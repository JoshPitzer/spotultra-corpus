---
plane: Fabric
spotultra_id: "588"
operation_id: Items_ListSnowflakeDatabases
capability: databases/snowflake-database/list
method: GET
path: /v1/workspaces/{workspaceId}/snowflakeDatabases
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 588 — Items_ListSnowflakeDatabases

## Use this when

- You want to see every Snowflake Database item that exists in a workspace.
- You need to check whether a particular Snowflake Database has already been created in a workspace before creating another one.
- You're building an inventory of all Snowflake-backed items across a workspace's folders.
- You want to find the ID of a Snowflake Database item by browsing the workspace instead of already knowing it.
- You need to scope the listing to a single folder in the workspace, with or without its nested folders.
- You're paging through a large workspace's Snowflake Database items to process them one batch at a time.
