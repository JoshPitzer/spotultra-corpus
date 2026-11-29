---
plane: Fabric
spotultra_id: "477"
operation_id: Items_GetMLModel
capability: ml/ml-model/get
method: GET
path: /v1/workspaces/{workspaceId}/mlModels/{mlModelId}
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 477 — Items_GetMLModel

## Commonly confused with

### Fabric 474 — Items_ListMLModels

This sibling lists every ML Model in a workspace (or folder) rather than retrieving one specific model.

Choose Fabric 474 when: the caller doesn't already know a specific model's ID and needs to browse all models in a workspace.
Choose this operation when: the caller already knows the specific model's ID and wants only that item's properties.

### Fabric 475 — Items_CreateMLModel

This sibling creates a new ML Model rather than retrieving an existing one.

Choose Fabric 475 when: the model doesn't exist yet and needs to be registered.
Choose this operation when: the model already exists and its current properties need to be read.

### Fabric 476 — Items_DeleteMLModel

This sibling removes an ML Model rather than reading its properties.

Choose Fabric 476 when: the goal is to remove the model from the workspace.
Choose this operation when: the goal is only to read the model's properties, leaving it in place.

### Fabric 478 — Items_UpdateMLModel

This sibling modifies an ML Model's description rather than only reading its current properties.

Choose Fabric 478 when: the goal is to change the model's description.
Choose this operation when: the goal is to read the model's current properties without changing them.
