---
plane: Fabric
spotultra_id: "589"
operation_id: Items_CreateSnowflakeDatabase
capability: databases/snowflake-database/create
method: POST
path: /v1/workspaces/{workspaceId}/snowflakeDatabases
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 589 — Items_CreateSnowflakeDatabase

## Use this when

- You want to bring a Snowflake account's data into a Fabric workspace as a new item.
- You have a connection to a Snowflake database set up and want to create the corresponding Fabric item from it.
- You need a new, empty Snowflake Database item in a workspace with just a display name and description.
- You want to recreate a Snowflake Database item's structure in a new workspace by supplying its definition directly.
- You need to apply a sensitivity label to a Snowflake Database item at the moment it's created.
- You're setting up Iceberg table access in Fabric backed by an existing Snowflake account and need the workspace item that represents it.
