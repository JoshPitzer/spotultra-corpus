---
plane: Fabric
spotultra_id: "475"
operation_id: Items_CreateMLModel
capability: ml/ml-model/create
method: POST
path: /v1/workspaces/{workspaceId}/mlModels
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 475 — Items_CreateMLModel

## Commonly confused with

### Fabric 474 — Items_ListMLModels

This sibling lists the ML Models that already exist in a workspace rather than creating a new one.

Choose Fabric 474 when: the goal is to see which ML Models are already registered in a workspace.
Choose this operation when: the goal is to register a new ML Model that doesn't exist yet.

### Fabric 476 — Items_DeleteMLModel

This sibling removes an existing ML Model from a workspace — the inverse of creating one.

Choose Fabric 476 when: the goal is to permanently or soft-delete an ML Model that's no longer needed.
Choose this operation when: the goal is to bring a new ML Model into existence in the workspace.

### Fabric 477 — Items_GetMLModel

This sibling retrieves the properties of one already-existing ML Model rather than creating a new item.

Choose Fabric 477 when: the ML Model already exists and the caller wants to read its current properties.
Choose this operation when: the ML Model does not yet exist and needs to be registered.

### Fabric 478 — Items_UpdateMLModel

This sibling modifies the description of an ML Model that already exists rather than creating a new one.

Choose Fabric 478 when: the goal is to change the description on an existing ML Model.
Choose this operation when: the goal is to bring a brand-new ML Model item into existence.
