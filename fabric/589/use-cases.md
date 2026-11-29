---
plane: Fabric
spotultra_id: "589"
operation_id: Items_CreateSnowflakeDatabase
capability: databases/snowflake-database/create
method: POST
path: /v1/workspaces/{workspaceId}/snowflakeDatabases
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 589 — Items_CreateSnowflakeDatabase

## 1. Connecting a Snowflake account's data to a new workspace

A data engineer has just set up a connection to their organization's Snowflake account and wants Fabric to expose that database's Iceberg tables in a workspace. Creating a Snowflake Database item with the creation payload's connection ID and Snowflake database name provisions the item and starts making that data available in Fabric.

## 2. Standing up a placeholder item before configuration is finalized

A workspace administrator wants to reserve a Snowflake Database item with a meaningful display name and description while the Snowflake-side connection details are still being finalized. Creating the item with just a display name and description gives them a named item to reference immediately.

## 3. Replicating a Snowflake Database item's structure into another workspace

A platform team wants a second workspace to have a Snowflake Database item configured identically to one in an existing workspace. Supplying the definition (the same part files) when creating the new item recreates that structure in the target workspace.
