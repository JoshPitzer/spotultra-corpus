---
plane: Fabric
spotultra_id: "591"
operation_id: Items_GetSnowflakeDatabase
capability: databases/snowflake-database/get
method: GET
path: /v1/workspaces/{workspaceId}/snowflakeDatabases/{snowflakeDatabaseId}
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 591 — Items_GetSnowflakeDatabase

## Commonly confused with

### Fabric 588 — Items_ListSnowflakeDatabases

This id retrieves a single item's properties by its known ID; sibling 588 returns all Snowflake Database items in a workspace when the caller doesn't yet know a specific ID.

Choose Fabric 588 when: you don't know which items exist yet and need to browse the workspace.
Choose this operation when: the item's ID is already known and you just need its properties.

### Fabric 589 — Items_CreateSnowflakeDatabase

This id reads an existing item's properties; sibling 589 creates a brand-new Snowflake Database item.

Choose Fabric 589 when: the item doesn't exist yet and needs to be provisioned.
Choose this operation when: the item already exists and you only need to read it.

### Fabric 590 — Items_DeleteSnowflakeDatabase

This id only reads a single item's properties; sibling 590 removes that item from the workspace.

Choose Fabric 590 when: the item needs to be removed.
Choose this operation when: you only need to see the item's current properties, with no change.

### Fabric 592 — Items_UpdateSnowflakeDatabase

This id is read-only; sibling 592 changes the display name or description of the item.

Choose Fabric 592 when: the item's display name or description needs to change.
Choose this operation when: no change is needed — you just need to read its properties.

### Fabric 593 — Items_GetSnowflakeDatabaseDefinition

This id returns the item's top-level properties (name, connection, SQL endpoint details); sibling 593 returns the item's full definition payload (its underlying part files).

Choose Fabric 593 when: you need the raw definition content of the item, not just its summary properties.
Choose this operation when: the summary properties (name, connection, SQL endpoint info) are what's needed.

### Fabric 594 — Items_UpdateSnowflakeDatabaseDefinition

This id is a read of the item's properties; sibling 594 sends a definition to the item.

Choose Fabric 594 when: a definition needs to be sent to an existing item. In tests no update changed the item.
Choose this operation when: you only need to read the item's properties, not change them.
