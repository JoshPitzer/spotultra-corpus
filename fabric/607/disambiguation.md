---
plane: Fabric
spotultra_id: "607"
operation_id: Items_GetSparkJobDefinition
capability: spark/spark-job-definition/get
method: GET
path: /v1/workspaces/{workspaceId}/sparkJobDefinitions/{sparkJobDefinitionId}
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 607 — Items_GetSparkJobDefinition

## Commonly confused with

### Fabric 604 — Items_ListSparkJobDefinitions

This sibling lists every spark job definition in a workspace rather than retrieving one already-known item.

Choose Fabric 604 when: the spark job definition's ID isn't known yet, or a full inventory of the workspace's items is needed.
Choose this operation when: the ID of a specific spark job definition is already known and only its properties are needed.

### Fabric 605 — Items_CreateSparkJobDefinition

This sibling creates a brand-new spark job definition rather than reading the properties of one that already exists.

Choose Fabric 605 when: no such item exists yet and one needs to be created.
Choose this operation when: the item already exists and its current properties need to be read.

### Fabric 608 — Items_UpdateSparkJobDefinition

This sibling changes a spark job definition's display name or description rather than only reading its current properties.

Choose Fabric 608 when: an existing spark job definition's display name or description needs to change.
Choose this operation when: the goal is only to read the current properties, not to modify them.

### Fabric 606 — Items_DeleteSparkJobDefinition

This sibling permanently removes a spark job definition rather than reading it.

Choose Fabric 606 when: a specific spark job definition needs to be removed from the workspace.
Choose this operation when: the item should remain untouched and only its properties need to be read.

### Fabric 609 — Items_GetSparkJobDefinitionDefinition

This sibling retrieves the spark job definition's underlying definition payload (its file parts), a different and more detailed resource than this operation's basic properties.

Choose Fabric 609 when: the actual executable content — the main file, libraries, and configuration parts — of the spark job definition is needed.
Choose this operation when: only the item's basic properties (display name, description, OneLake root path, tags, sensitivity label) are needed, not its file content.

### Fabric 614 — Items_UpdateSparkJobDefinitionDefinition

This sibling overwrites the spark job definition's definition payload rather than reading its basic properties.

Choose Fabric 614 when: the executable content of an existing spark job definition needs to be replaced.
Choose this operation when: the goal is only to read the item's current basic properties.
