---
plane: Fabric
spotultra_id: "478"
operation_id: Items_UpdateMLModel
capability: ml/ml-model/update
method: PATCH
path: /v1/workspaces/{workspaceId}/mlModels/{mlModelId}
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 478 — Items_UpdateMLModel

## Commonly confused with

### Fabric 474 — Items_ListMLModels

This sibling lists the ML Models present in a workspace rather than modifying one.

Choose Fabric 474 when: the goal is to see which models exist, for example to find the one that needs updating.
Choose this operation when: the target model's ID is already known and its description needs to change.

### Fabric 475 — Items_CreateMLModel

This sibling creates a brand-new ML Model rather than modifying an existing one.

Choose Fabric 475 when: the model does not yet exist and needs to be registered.
Choose this operation when: the model already exists and only its description needs to change.

### Fabric 476 — Items_DeleteMLModel

This sibling removes an ML Model entirely rather than modifying its description.

Choose Fabric 476 when: the goal is to remove the model from the workspace.
Choose this operation when: the goal is to keep the model but change its description.

### Fabric 477 — Items_GetMLModel

This sibling reads a model's current properties without changing them.

Choose Fabric 477 when: the goal is only to inspect the model's current properties.
Choose this operation when: the goal is to change the model's description, not merely read it.
