---
plane: Fabric
spotultra_id: "614"
operation_id: Items_UpdateSparkJobDefinitionDefinition
capability: spark/spark-job-definition/update-definition
method: POST
path: /v1/workspaces/{workspaceId}/sparkJobDefinitions/{sparkJobDefinitionId}/updateDefinition
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 614 — Items_UpdateSparkJobDefinitionDefinition

## Commonly confused with

### Fabric 605 — Items_CreateSparkJobDefinition

This sibling creates the reusable spark job definition item itself rather than replacing the content of one that already exists.

Choose Fabric 605 when: the spark job definition item does not exist yet.
Choose this operation when: the item already exists and its file-part content needs to be replaced.

### Fabric 607 — Items_GetSparkJobDefinition

This sibling reads the item's basic properties (display name, description, OneLake root path) rather than changing its definition content.

Choose Fabric 607 when: only the item's basic metadata needs to be read.
Choose this operation when: the item's executable content (main script, libraries, configuration) needs to be replaced.

### Fabric 608 — Items_UpdateSparkJobDefinition

This sibling edits the item's `displayName` or `description` metadata fields rather than its definition (file parts) content.

Choose Fabric 608 when: only the item's display name or description needs to change.
Choose this operation when: the item's underlying main script, libraries, or configuration files need to be replaced.

### Fabric 606 — Items_DeleteSparkJobDefinition

This sibling removes the job definition item entirely rather than replacing its content.

Choose Fabric 606 when: the spark job definition is no longer needed and should be removed.
Choose this operation when: the item should be kept, but its file-part content needs to be replaced.

### Fabric 609 — Items_GetSparkJobDefinitionDefinition

This sibling retrieves the item's current definition payload rather than replacing it.

Choose Fabric 609 when: the goal is to read the item's current file parts, for example before deciding what to change.
Choose this operation when: the goal is to write new file parts, replacing what's there now.

### Fabric 604 — Items_ListSparkJobDefinitions

This sibling lists the spark job definitions in a workspace rather than changing one item's definition content.

Choose Fabric 604 when: the ID of the spark job definition to update isn't known yet.
Choose this operation when: the target item's ID is known and its file-part content needs to be replaced.
