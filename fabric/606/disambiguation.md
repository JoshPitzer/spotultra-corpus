---
plane: Fabric
spotultra_id: "606"
operation_id: Items_DeleteSparkJobDefinition
capability: spark/spark-job-definition/delete
method: DELETE
path: /v1/workspaces/{workspaceId}/sparkJobDefinitions/{sparkJobDefinitionId}
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 606 — Items_DeleteSparkJobDefinition

## Commonly confused with

### Fabric 607 — Items_GetSparkJobDefinition

This sibling reads an item's properties rather than removing it.

Choose Fabric 607 when: the item should remain untouched and only its properties need to be read.
Choose this operation when: the item is no longer needed and should be removed.

### Fabric 604 — Items_ListSparkJobDefinitions

This sibling lists the spark job definitions in a workspace rather than deleting one.

Choose Fabric 604 when: the goal is to discover which spark job definitions exist, without removing any.
Choose this operation when: a specific, already-identified spark job definition needs to be removed.

### Fabric 605 — Items_CreateSparkJobDefinition

This sibling creates a new item, the inverse of this delete operation.

Choose Fabric 605 when: a new spark job definition needs to be brought into existence.
Choose this operation when: an existing spark job definition needs to be removed.

### Fabric 608 — Items_UpdateSparkJobDefinition

This sibling modifies an item's display name or description in place rather than permanently removing it.

Choose Fabric 608 when: the item should be kept but its display name or description needs to change.
Choose this operation when: the item itself should no longer exist in the workspace.

### Fabric 609 — Items_GetSparkJobDefinitionDefinition

This sibling retrieves the item's definition payload rather than removing the item.

Choose Fabric 609 when: the goal is to read the item's executable content before deciding what to do with it.
Choose this operation when: the decision has already been made to remove the item entirely.

### Fabric 614 — Items_UpdateSparkJobDefinitionDefinition

This sibling overwrites the item's definition payload rather than removing the item itself.

Choose Fabric 614 when: the item should be kept but its executable content needs to be replaced.
Choose this operation when: the item itself is no longer needed and should be deleted.
