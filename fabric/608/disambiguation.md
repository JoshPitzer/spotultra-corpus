---
plane: Fabric
spotultra_id: "608"
operation_id: Items_UpdateSparkJobDefinition
capability: spark/spark-job-definition/update
method: PATCH
path: /v1/workspaces/{workspaceId}/sparkJobDefinitions/{sparkJobDefinitionId}
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 608 — Items_UpdateSparkJobDefinition

## Commonly confused with

### Fabric 607 — Items_GetSparkJobDefinition

This sibling only reads an item's current properties rather than changing them.

Choose Fabric 607 when: the current display name, description, or other properties simply need to be read.
Choose this operation when: the display name or description needs to be changed.

### Fabric 604 — Items_ListSparkJobDefinitions

This sibling lists the spark job definitions in a workspace rather than updating one specific item.

Choose Fabric 604 when: the ID of the item to update isn't known yet and the workspace needs to be scanned first.
Choose this operation when: the target item's ID is already known and its metadata needs to change.

### Fabric 605 — Items_CreateSparkJobDefinition

This sibling creates a brand-new item rather than modifying an existing one.

Choose Fabric 605 when: the spark job definition doesn't exist yet.
Choose this operation when: the spark job definition already exists and only its display name or description needs to change.

### Fabric 606 — Items_DeleteSparkJobDefinition

This sibling permanently removes an item rather than modifying it.

Choose Fabric 606 when: the spark job definition is no longer needed and should be removed entirely.
Choose this operation when: the item should be kept, only its display name or description should change.

### Fabric 609 — Items_GetSparkJobDefinitionDefinition

This sibling retrieves the definition payload (file parts) of a spark job definition; it does not change anything and covers a different resource than this operation's metadata fields.

Choose Fabric 609 when: the goal is to read the item's executable content, not its display name or description.
Choose this operation when: the goal is to change the item's display name or description, not its executable content.

### Fabric 614 — Items_UpdateSparkJobDefinitionDefinition

This sibling overwrites the spark job definition's definition payload (its file parts: main script, libraries, configuration) rather than its `displayName` or `description` metadata fields.

Choose Fabric 614 when: the executable content of an existing spark job definition needs to be replaced.
Choose this operation when: only the item's display name or description needs to change, leaving its executable content untouched.
