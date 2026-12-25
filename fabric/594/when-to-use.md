---
plane: Fabric
spotultra_id: "594"
operation_id: Items_UpdateSnowflakeDatabaseDefinition
capability: databases/snowflake-database/update-definition
method: POST
path: /v1/workspaces/{workspaceId}/snowflakeDatabases/{snowflakeDatabaseId}/updateDefinition
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 594 — Items_UpdateSnowflakeDatabaseDefinition

## Use this when

- You want to send a definition to an existing Snowflake Database item and will read it back, because in tests no update changed the item.
