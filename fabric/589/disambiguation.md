---
plane: Fabric
spotultra_id: "589"
operation_id: Items_CreateSnowflakeDatabase
capability: databases/snowflake-database/create
method: POST
path: /v1/workspaces/{workspaceId}/snowflakeDatabases
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 589 — Items_CreateSnowflakeDatabase

## Commonly confused with

### Fabric 588 — Items_ListSnowflakeDatabases

This id creates a brand-new Snowflake Database item; sibling 588 only lists the Snowflake Database items that already exist in a workspace.

Choose Fabric 588 when: you want to see the items that already exist, not add a new one.
Choose this operation when: a new Snowflake Database item needs to be provisioned in the workspace.

### Fabric 590 — Items_DeleteSnowflakeDatabase

This id adds a new item to the workspace; sibling 590 removes one specific existing Snowflake Database item by its ID.

Choose Fabric 590 when: an existing Snowflake Database item needs to be removed.
Choose this operation when: a new item needs to be provisioned, not removed.

### Fabric 591 — Items_GetSnowflakeDatabase

This id provisions a new Snowflake Database item; sibling 591 only reads the properties of one item that already exists.

Choose Fabric 591 when: you already have an item and only need to read its current properties.
Choose this operation when: the item doesn't exist yet and needs to be created.

### Fabric 592 — Items_UpdateSnowflakeDatabase

This id creates a new Snowflake Database item; sibling 592 changes the display name or description of an item that already exists.

Choose Fabric 592 when: an existing item's display name or description needs to change.
Choose this operation when: the item doesn't exist yet.

### Fabric 593 — Items_GetSnowflakeDatabaseDefinition

This id creates a new item, optionally from a supplied definition; sibling 593 retrieves the full definition payload of an item that already exists.

Choose Fabric 593 when: you need to read back the definition of an existing Snowflake Database item.
Choose this operation when: no item exists yet and one needs to be created, whether from a definition or not.

### Fabric 594 — Items_UpdateSnowflakeDatabaseDefinition

This id creates a new item and can set its initial definition; sibling 594 sends a definition to an item that already exists.

Choose Fabric 594 when: a definition needs to be sent to an existing item. In tests no update changed the item.
Choose this operation when: the item doesn't exist yet and needs to be created for the first time.
