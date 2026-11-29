---
plane: Fabric
spotultra_id: "592"
operation_id: Items_UpdateSnowflakeDatabase
capability: databases/snowflake-database/update
method: PATCH
path: /v1/workspaces/{workspaceId}/snowflakeDatabases/{snowflakeDatabaseId}
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 592 — Items_UpdateSnowflakeDatabase

## Commonly confused with

### Fabric 588 — Items_ListSnowflakeDatabases

This id changes an existing item's display name or description; sibling 588 only lists the Snowflake Database items in a workspace without changing any of them.

Choose Fabric 588 when: you want to see what items exist, not change one.
Choose this operation when: a specific, already-identified item's display name or description needs to change.

### Fabric 589 — Items_CreateSnowflakeDatabase

This id updates an item that already exists; sibling 589 creates a brand-new Snowflake Database item.

Choose Fabric 589 when: the item doesn't exist yet and needs to be provisioned.
Choose this operation when: the item already exists and its display name or description needs to change.

### Fabric 590 — Items_DeleteSnowflakeDatabase

This id changes an item's metadata while keeping it in place; sibling 590 removes the item entirely.

Choose Fabric 590 when: the item should no longer exist at all.
Choose this operation when: the item should keep existing but with an updated display name or description.

### Fabric 591 — Items_GetSnowflakeDatabase

This id changes the item's display name or description; sibling 591 only reads the item's current properties without changing anything.

Choose Fabric 591 when: no change is intended — you just need to read the item's current properties.
Choose this operation when: the item's display name or description needs to change.

### Fabric 593 — Items_GetSnowflakeDatabaseDefinition

This id changes the item's display name or description only; sibling 593 reads the item's full definition payload (its underlying part files).

Choose Fabric 593 when: you need to read the item's definition content, not change its display name or description.
Choose this operation when: only the display name or description needs to change.

### Fabric 594 — Items_UpdateSnowflakeDatabaseDefinition

This id changes only the item's display name or description; sibling 594 overwrites the item's full definition payload (its underlying part files), leaving display name and description untouched.

Choose Fabric 594 when: the item's underlying definition content needs to be replaced.
Choose this operation when: only the display name or description needs to change, not the definition content.
