---
plane: Fabric
spotultra_id: "609"
operation_id: Items_GetSparkJobDefinitionDefinition
capability: spark/spark-job-definition/get-definition
method: POST
path: /v1/workspaces/{workspaceId}/sparkJobDefinitions/{sparkJobDefinitionId}/getDefinition
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 609 — Items_GetSparkJobDefinitionDefinition

## Commonly confused with

### Fabric 607 — Items_GetSparkJobDefinition

This sibling retrieves the item's basic properties/metadata (display name, description, OneLake root path, sensitivity label) rather than its full definition payload.

Choose Fabric 607 when: only the item's basic metadata is needed, not its executable file content.
Choose this operation when: the actual main script, libraries, and configuration parts of the spark job definition are needed.

### Fabric 608 — Items_UpdateSparkJobDefinition

This sibling writes changes to the item's display name or description rather than reading its definition.

Choose Fabric 608 when: the goal is to change the item's display name or description.
Choose this operation when: the goal is to read the item's current definition content, not to change any metadata.

### Fabric 605 — Items_CreateSparkJobDefinition

This sibling creates a new item, optionally with a definition supplied at creation time, rather than reading the definition of one that already exists.

Choose Fabric 605 when: the spark job definition doesn't exist yet and needs to be created.
Choose this operation when: the item already exists and its current definition content needs to be read.

### Fabric 604 — Items_ListSparkJobDefinitions

This sibling lists items in a workspace rather than retrieving one's definition.

Choose Fabric 604 when: the ID of the target spark job definition isn't known yet.
Choose this operation when: the item's ID is known and its definition content specifically is needed.

### Fabric 614 — Items_UpdateSparkJobDefinitionDefinition

This sibling overwrites the spark job definition's definition payload rather than reading it.

Choose Fabric 614 when: the goal is to replace the item's file parts with new content.
Choose this operation when: the goal is to read the item's current file parts, not to change them.
