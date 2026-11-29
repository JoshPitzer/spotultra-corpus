---
plane: Fabric
spotultra_id: "604"
operation_id: Items_ListSparkJobDefinitions
capability: spark/spark-job-definition/list
method: GET
path: /v1/workspaces/{workspaceId}/sparkJobDefinitions
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 604 — Items_ListSparkJobDefinitions

## Commonly confused with

### Fabric 605 — Items_CreateSparkJobDefinition

This sibling creates a brand-new spark job definition item in the workspace rather than listing the ones that already exist.

Choose Fabric 605 when: the goal is to bring a new spark job definition into existence in a workspace.
Choose this operation when: the goal is to see what spark job definitions already exist in a workspace.

### Fabric 607 — Items_GetSparkJobDefinition

This sibling retrieves the properties of one specific, already-known spark job definition rather than every item in the workspace.

Choose Fabric 607 when: the spark job definition's ID is already known and only that single item's properties are needed.
Choose this operation when: the full set of spark job definitions in a workspace (or folder) needs to be enumerated.

### Fabric 608 — Items_UpdateSparkJobDefinition

This sibling changes the display name or description of an existing spark job definition rather than reading a list of items.

Choose Fabric 608 when: an existing spark job definition's metadata needs to be modified.
Choose this operation when: the need is only to see which spark job definitions exist, not to change any of them.

### Fabric 606 — Items_DeleteSparkJobDefinition

This sibling permanently removes a spark job definition from the workspace rather than reading anything.

Choose Fabric 606 when: a specific, already-identified spark job definition needs to be removed.
Choose this operation when: the goal is discovery — finding out which spark job definitions exist — not removal.

### Fabric 609 — Items_GetSparkJobDefinitionDefinition

This sibling retrieves the full definition payload (the underlying file parts) of one specific spark job definition rather than a workspace-wide list of items.

Choose Fabric 609 when: the actual definition content (files/parts) of one already-identified spark job definition is needed.
Choose this operation when: only the basic inventory of items in the workspace is needed, not any item's definition content.

### Fabric 614 — Items_UpdateSparkJobDefinitionDefinition

This sibling overwrites the definition payload of one specific, already-identified spark job definition rather than listing items in a workspace.

Choose Fabric 614 when: the executable content of an existing spark job definition needs to be replaced.
Choose this operation when: the task is to enumerate existing spark job definitions, not to change any of their content.
