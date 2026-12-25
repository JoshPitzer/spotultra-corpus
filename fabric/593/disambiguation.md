---
plane: Fabric
spotultra_id: "593"
operation_id: Items_GetSnowflakeDatabaseDefinition
capability: databases/snowflake-database/get-definition
method: POST
path: /v1/workspaces/{workspaceId}/snowflakeDatabases/{snowflakeDatabaseId}/getDefinition
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 593 — Items_GetSnowflakeDatabaseDefinition

## Commonly confused with

### Fabric 588 — Items_ListSnowflakeDatabases

This id retrieves the full definition payload of one specific item; sibling 588 lists all Snowflake Database items in a workspace with just their summary properties.

Choose Fabric 588 when: you want to browse or enumerate the items in a workspace, not read one item's definition.
Choose this operation when: a specific, already-identified item's full definition content is needed.

### Fabric 589 — Items_CreateSnowflakeDatabase

This id reads an existing item's definition; sibling 589 creates a brand-new Snowflake Database item, optionally supplying an initial definition.

Choose Fabric 589 when: the item doesn't exist yet and needs to be created.
Choose this operation when: the item already exists and its definition content needs to be read.

### Fabric 590 — Items_DeleteSnowflakeDatabase

This id reads the item's definition without changing it; sibling 590 removes the item from the workspace entirely.

Choose Fabric 590 when: the item needs to be removed.
Choose this operation when: the item's definition content needs to be retrieved, not the item removed.

### Fabric 591 — Items_GetSnowflakeDatabase

This id retrieves the item's full definition payload (its underlying part files); sibling 591 retrieves only the item's summary properties (name, connection, SQL endpoint details).

Choose Fabric 591 when: only the summary properties are needed, not the raw definition content.
Choose this operation when: the item's full definition content, as structured parts, is needed.

### Fabric 592 — Items_UpdateSnowflakeDatabase

This id reads the item's definition; sibling 592 changes the item's display name or description, not its definition.

Choose Fabric 592 when: the item's display name or description needs to change.
Choose this operation when: the item's definition content needs to be read, with no change intended.

### Fabric 594 — Items_UpdateSnowflakeDatabaseDefinition

This id reads the item's current definition; sibling 594 sends a definition to the item.

Choose Fabric 594 when: a definition needs to be sent to an existing item. In tests no update changed the item.
Choose this operation when: the item's current definition content needs to be read, not changed.
