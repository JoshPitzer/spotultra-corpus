---
plane: Fabric
spotultra_id: "590"
operation_id: Items_DeleteSnowflakeDatabase
capability: databases/snowflake-database/delete
method: DELETE
path: /v1/workspaces/{workspaceId}/snowflakeDatabases/{snowflakeDatabaseId}
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 590 — Items_DeleteSnowflakeDatabase

## Commonly confused with

### Fabric 588 — Items_ListSnowflakeDatabases

This id removes one specific Snowflake Database item; sibling 588 only lists the Snowflake Database items already in a workspace, without removing any.

Choose Fabric 588 when: you want to see what items exist, not remove one.
Choose this operation when: a specific, already-identified item needs to be removed.

### Fabric 589 — Items_CreateSnowflakeDatabase

This id deletes an existing item; sibling 589 creates a brand-new Snowflake Database item.

Choose Fabric 589 when: a new Snowflake Database item needs to be provisioned.
Choose this operation when: an existing item needs to be removed, not added.

### Fabric 591 — Items_GetSnowflakeDatabase

This id permanently or soft-deletes an item; sibling 591 only reads a single item's current properties without changing anything.

Choose Fabric 591 when: you just need to read an item's properties, with no change intended.
Choose this operation when: the item needs to be removed from the workspace.

### Fabric 592 — Items_UpdateSnowflakeDatabase

This id removes an item entirely; sibling 592 changes the display name or description of an item that continues to exist.

Choose Fabric 592 when: the item should keep existing but with an updated display name or description.
Choose this operation when: the item should no longer exist at all.

### Fabric 593 — Items_GetSnowflakeDatabaseDefinition

This id deletes the item; sibling 593 reads the full definition payload of an item that continues to exist.

Choose Fabric 593 when: you need to retrieve an item's definition content, not remove the item.
Choose this operation when: the item itself should be deleted.

### Fabric 594 — Items_UpdateSnowflakeDatabaseDefinition

This id removes the item outright; sibling 594 overwrites the definition payload of an item that continues to exist.

Choose Fabric 594 when: the item should remain but its underlying definition content needs to be replaced.
Choose this operation when: the item should be deleted entirely.
