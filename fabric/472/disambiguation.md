---
plane: Fabric
spotultra_id: "472"
operation_id: Items_GetMLExperiment
capability: ml/ml-experiment/get
method: GET
path: /v1/workspaces/{workspaceId}/mlExperiments/{mlExperimentId}
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 472 — Items_GetMLExperiment

## Commonly confused with

### Fabric 469 — Items_ListMLExperiments

This sibling returns every ML Experiment item in a workspace (or folder) rather than one specific item by ID.

Choose Fabric 469 when: the set of ML Experiment items is not yet known, or all experiments in a workspace need to be discovered.
Choose this operation when: the ML Experiment item's ID is already known and only that one item's properties are needed.

### Fabric 470 — Items_CreateMLExperiment

This sibling brings a new ML Experiment item into existence rather than reading an existing one.

Choose Fabric 470 when: the ML Experiment item does not yet exist and needs to be created.
Choose this operation when: the ML Experiment item already exists and its current properties need to be read.

### Fabric 471 — Items_DeleteMLExperiment

This sibling removes an ML Experiment item rather than reading it.

Choose Fabric 471 when: the goal is to permanently or soft-remove the ML Experiment item.
Choose this operation when: the goal is only to inspect the item's current properties, leaving it in place.

### Fabric 473 — Items_UpdateMLExperiment

This sibling changes an ML Experiment item's display name or description rather than only reading them.

Choose Fabric 473 when: the goal is to modify the item's display name or description.
Choose this operation when: the goal is only to read the item's current properties, without changing anything.
