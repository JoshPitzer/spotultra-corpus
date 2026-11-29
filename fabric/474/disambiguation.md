---
plane: Fabric
spotultra_id: "474"
operation_id: Items_ListMLModels
capability: ml/ml-model/list
method: GET
path: /v1/workspaces/{workspaceId}/mlModels
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 474 — Items_ListMLModels

## Commonly confused with

### Fabric 475 — Items_CreateMLModel

This sibling creates a new ML Model item in a workspace rather than listing the ones that already exist.

Choose Fabric 475 when: the goal is to register a brand-new machine learning model item in a workspace.
Choose this operation when: the goal is to see the ML Models that already exist in a workspace.

### Fabric 476 — Items_DeleteMLModel

This sibling removes one existing ML Model item from a workspace rather than listing them.

Choose Fabric 476 when: the goal is to permanently or soft-delete a specific ML Model that is no longer needed.
Choose this operation when: the goal is to enumerate the ML Models currently present, not remove any of them.

### Fabric 477 — Items_GetMLModel

This sibling retrieves the properties of one specific ML Model, identified by its ID, rather than listing every model in the workspace.

Choose Fabric 477 when: the caller already knows the ML Model's ID and wants only that item's properties.
Choose this operation when: the caller wants the full set of ML Models in a workspace (or folder), not a single known item.

### Fabric 478 — Items_UpdateMLModel

This sibling changes the description of one existing ML Model rather than listing models.

Choose Fabric 478 when: the goal is to modify a specific ML Model's description.
Choose this operation when: the goal is to read the set of ML Models present, with no modification involved.
