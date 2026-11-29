---
plane: Fabric
spotultra_id: "591"
operation_id: Items_GetSnowflakeDatabase
capability: databases/snowflake-database/get
method: GET
path: /v1/workspaces/{workspaceId}/snowflakeDatabases/{snowflakeDatabaseId}
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 591 — Items_GetSnowflakeDatabase

## Use this when

- You already know a Snowflake Database item's ID and want to see its current properties.
- You need to check the SQL endpoint connection string or provisioning status of a specific Snowflake Database item.
- You want to confirm the Snowflake database name or default schema a specific item is connected to.
- You need to look up a Snowflake Database item's display name, description, or sensitivity label before making a decision about it.
- You're verifying that a Snowflake Database item's connection is fully provisioned before using it.
- You want the OneLake tables path or volume path for a specific Snowflake Database item.
