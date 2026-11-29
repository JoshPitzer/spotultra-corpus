---
plane: Fabric
spotultra_id: "605"
operation_id: Items_CreateSparkJobDefinition
capability: spark/spark-job-definition/create
method: POST
path: /v1/workspaces/{workspaceId}/sparkJobDefinitions
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 605 — Items_CreateSparkJobDefinition

## Commonly confused with

### Fabric 604 — Items_ListSparkJobDefinitions

This sibling lists the spark job definitions that already exist in a workspace rather than creating a new one.

Choose Fabric 604 when: the goal is to see which spark job definitions already exist in a workspace.
Choose this operation when: the goal is to bring a brand-new spark job definition into existence.

### Fabric 607 — Items_GetSparkJobDefinition

This sibling reads the basic properties of an already-existing spark job definition rather than creating one.

Choose Fabric 607 when: an existing spark job definition's ID is known and its properties need to be read.
Choose this operation when: no such item exists yet and one needs to be created.

### Fabric 608 — Items_UpdateSparkJobDefinition

This sibling changes the display name or description of an existing spark job definition rather than creating a new item.

Choose Fabric 608 when: an existing spark job definition's display name or description needs to change.
Choose this operation when: a new spark job definition needs to be brought into existence for the first time.

### Fabric 606 — Items_DeleteSparkJobDefinition

This sibling permanently removes an existing spark job definition, the inverse of this create operation.

Choose Fabric 606 when: an existing spark job definition is no longer needed and should be removed.
Choose this operation when: a spark job definition needs to be added to a workspace.

### Fabric 609 — Items_GetSparkJobDefinitionDefinition

This sibling retrieves the definition payload of an already-existing spark job definition rather than creating one.

Choose Fabric 609 when: the file-part content of an existing spark job definition needs to be read.
Choose this operation when: the item does not yet exist and needs to be created, optionally with its definition included.

### Fabric 614 — Items_UpdateSparkJobDefinitionDefinition

This sibling overwrites the definition payload of an already-existing spark job definition rather than creating a new item.

Choose Fabric 614 when: an existing spark job definition's file-part content needs to be replaced.
Choose this operation when: the spark job definition item itself does not yet exist.
