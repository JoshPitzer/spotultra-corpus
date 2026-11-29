---
plane: Fabric
spotultra_id: "592"
operation_id: Items_UpdateSnowflakeDatabase
capability: databases/snowflake-database/update
method: PATCH
path: /v1/workspaces/{workspaceId}/snowflakeDatabases/{snowflakeDatabaseId}
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 592 — Items_UpdateSnowflakeDatabase

## Use this when

- You want to rename an existing Snowflake Database item.
- You need to update the description of a Snowflake Database item to reflect its current purpose.
- You're standardizing display names across a workspace's Snowflake Database items.
- You want to clarify what a Snowflake Database item is used for by editing its description, without touching its connection.
- You made a typo in a Snowflake Database item's display name when it was created and need to correct it.
- You're relabeling a Snowflake Database item as part of a broader workspace reorganization, without recreating the item.
