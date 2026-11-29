---
plane: Fabric
spotultra_id: "476"
operation_id: Items_DeleteMLModel
capability: ml/ml-model/delete
method: DELETE
path: /v1/workspaces/{workspaceId}/mlModels/{mlModelId}
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 476 — Items_DeleteMLModel

## Commonly confused with

### Fabric 474 — Items_ListMLModels

This sibling lists the ML Models present in a workspace rather than removing any of them.

Choose Fabric 474 when: the goal is to see which ML Models exist, for example to decide which one to remove.
Choose this operation when: the target ML Model's ID is already known and it needs to be removed.

### Fabric 475 — Items_CreateMLModel

This sibling registers a new ML Model in a workspace — the inverse of deleting one.

Choose Fabric 475 when: the goal is to bring a new ML Model into existence.
Choose this operation when: the goal is to remove an ML Model that already exists.

### Fabric 477 — Items_GetMLModel

This sibling reads a specific ML Model's properties without removing it.

Choose Fabric 477 when: the goal is to inspect an ML Model's current properties, leaving it in place.
Choose this operation when: the goal is to remove the ML Model, not merely read it.

### Fabric 478 — Items_UpdateMLModel

This sibling changes an existing ML Model's description in place rather than removing the item.

Choose Fabric 478 when: the goal is to modify the model's description while keeping the model itself.
Choose this operation when: the goal is to remove the model item entirely.
