---
plane: Fabric
spotultra_id: "588"
operation_id: Items_ListSnowflakeDatabases
capability: databases/snowflake-database/list
method: GET
path: /v1/workspaces/{workspaceId}/snowflakeDatabases
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 588 — Items_ListSnowflakeDatabases

## Commonly confused with

### Fabric 589 — Items_CreateSnowflakeDatabase

This id lists all Snowflake Database items already in a workspace; sibling 589 creates a brand-new Snowflake Database item.

Choose Fabric 589 when: a new Snowflake Database item needs to be provisioned in the workspace.
Choose this operation when: you want to see the Snowflake Database items that already exist.

### Fabric 590 — Items_DeleteSnowflakeDatabase

This id lists all Snowflake Database items in a workspace; sibling 590 removes one specific Snowflake Database item by its ID.

Choose Fabric 590 when: a specific, already-identified Snowflake Database item needs to be removed.
Choose this operation when: you want to enumerate the items, not remove any of them.

### Fabric 591 — Items_GetSnowflakeDatabase

This id returns every Snowflake Database item in the workspace; sibling 591 returns the properties of one specific item identified by its ID.

Choose Fabric 591 when: you already know the Snowflake Database item's ID and want just its properties.
Choose this operation when: you don't yet know which items exist or what their IDs are.

### Fabric 592 — Items_UpdateSnowflakeDatabase

This id only reads the list of items; sibling 592 changes the display name or description of one specific Snowflake Database item.

Choose Fabric 592 when: an existing Snowflake Database item's display name or description needs to change.
Choose this operation when: no change is being made — you only need to see what exists.

### Fabric 593 — Items_GetSnowflakeDatabaseDefinition

This id returns the workspace-level item list with basic properties; sibling 593 returns one item's full definition payload (its underlying part files).

Choose Fabric 593 when: you need the full definition content of a specific, already-identified Snowflake Database item.
Choose this operation when: you only need the item's basic properties as part of a workspace-wide list.

### Fabric 594 — Items_UpdateSnowflakeDatabaseDefinition

This id is read-only and lists items; sibling 594 overwrites the full definition payload of one specific Snowflake Database item.

Choose Fabric 594 when: a specific item's underlying definition content needs to be replaced.
Choose this operation when: you are only browsing or enumerating items, not modifying any of them.
