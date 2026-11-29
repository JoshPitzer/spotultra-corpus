---
plane: Fabric
spotultra_id: "470"
operation_id: Items_CreateMLExperiment
capability: ml/ml-experiment/create
method: POST
path: /v1/workspaces/{workspaceId}/mlExperiments
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 470 — Items_CreateMLExperiment

## Commonly confused with

### Fabric 469 — Items_ListMLExperiments

This sibling lists the ML Experiment items that already exist in a workspace rather than creating a new one.

Choose Fabric 469 when: the goal is to see which ML Experiment items already exist in a workspace.
Choose this operation when: the goal is to bring a new ML Experiment item into existence.

### Fabric 471 — Items_DeleteMLExperiment

This sibling removes an existing ML Experiment item — the inverse of creating one.

Choose Fabric 471 when: the goal is to permanently or soft-remove an ML Experiment item that is no longer needed.
Choose this operation when: the goal is to add a brand-new ML Experiment item to a workspace.

### Fabric 472 — Items_GetMLExperiment

This sibling retrieves the properties of an ML Experiment item that already exists, identified by its ID, rather than creating one.

Choose Fabric 472 when: an ML Experiment item already exists and its current properties need to be read.
Choose this operation when: the ML Experiment item does not yet exist and needs to be created.

### Fabric 473 — Items_UpdateMLExperiment

This sibling changes the display name or description of an ML Experiment item that already exists, rather than creating a new one.

Choose Fabric 473 when: an existing ML Experiment item needs its display name or description changed.
Choose this operation when: no ML Experiment item exists yet for this purpose and a new one must be created.
