---
plane: Fabric
spotultra_id: "594"
operation_id: Items_UpdateSnowflakeDatabaseDefinition
capability: databases/snowflake-database/update-definition
method: POST
path: /v1/workspaces/{workspaceId}/snowflakeDatabases/{snowflakeDatabaseId}/updateDefinition
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 594 — Items_UpdateSnowflakeDatabaseDefinition

## Commonly confused with

### Fabric 588 — Items_ListSnowflakeDatabases

This id sends a definition to one specific item; sibling 588 only lists the Snowflake Database items in a workspace without changing any of them.

Choose Fabric 588 when: you want to see what items exist, not change one's definition.
Choose this operation when: a definition needs to be sent to an existing item. In tests no update changed the item.

### Fabric 589 — Items_CreateSnowflakeDatabase

This id sends a definition to an item that already exists; sibling 589 creates a brand-new Snowflake Database item, optionally with an initial definition.

Choose Fabric 589 when: the item doesn't exist yet and needs to be created for the first time.
Choose this operation when: a definition needs to be sent to an existing item. In tests no update changed the item.

### Fabric 590 — Items_DeleteSnowflakeDatabase

This id keeps the item in place and sends it a definition; sibling 590 removes the item from the workspace entirely.

Choose Fabric 590 when: the item should no longer exist at all.
Choose this operation when: a definition needs to be sent to an existing item. In tests no update changed the item.

### Fabric 591 — Items_GetSnowflakeDatabase

This id sends a definition to the item; sibling 591 only reads the item's summary properties without changing anything.

Choose Fabric 591 when: no change is intended — you just need to read the item's summary properties.
Choose this operation when: a definition needs to be sent to an existing item. In tests no update changed the item.

### Fabric 592 — Items_UpdateSnowflakeDatabase

This id sends a definition to the item; sibling 592 changes only the item's display name or description, leaving the definition untouched.

Choose Fabric 592 when: only the display name or description needs to change, not the definition content.
Choose this operation when: a definition needs to be sent to an existing item. In tests no update changed the item.

### Fabric 593 — Items_GetSnowflakeDatabaseDefinition

This id sends a definition to the item; sibling 593 reads the item's current definition without changing it.

Choose Fabric 593 when: the item's current definition content needs to be read, not changed.
Choose this operation when: a definition needs to be sent to an existing item. In tests no update changed the item.
