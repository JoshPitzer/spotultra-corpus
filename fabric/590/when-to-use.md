---
plane: Fabric
spotultra_id: "590"
operation_id: Items_DeleteSnowflakeDatabase
capability: databases/snowflake-database/delete
method: DELETE
path: /v1/workspaces/{workspaceId}/snowflakeDatabases/{snowflakeDatabaseId}
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 590 — Items_DeleteSnowflakeDatabase

## Use this when

- You need to remove a Snowflake Database item that's no longer needed in a workspace.
- You're cleaning up a workspace and want to get rid of an obsolete Snowflake connection item.
- You want to permanently and irrecoverably delete a Snowflake Database item, bypassing any soft-delete retention.
- You accidentally created a Snowflake Database item and want to undo it by deleting it.
- You're decommissioning a Snowflake data source and want its Fabric item removed as part of that process.
- You need to free up the display name of a Snowflake Database item by deleting the existing one that's using it.
