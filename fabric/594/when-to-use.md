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

- You need to replace a Snowflake Database item's entire underlying definition with new content.
- You're restoring a Snowflake Database item's definition from a previously exported backup.
- You want to push a definition edited outside Fabric back into a Snowflake Database item.
- You're syncing a Snowflake Database item's definition to match a version-controlled source of truth.
- You need to apply a structural change to a Snowflake Database item that isn't covered by updating just its display name or description.
- You're rolling back a Snowflake Database item to a known-good definition after an unwanted change.
