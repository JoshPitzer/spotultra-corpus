---
plane: Fabric
spotultra_id: "473"
operation_id: Items_UpdateMLExperiment
capability: ml/ml-experiment/update
method: PATCH
path: /v1/workspaces/{workspaceId}/mlExperiments/{mlExperimentId}
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 473 — Items_UpdateMLExperiment

## Commonly confused with

### Fabric 469 — Items_ListMLExperiments

This sibling lists ML Experiment items in a workspace rather than modifying one.

Choose Fabric 469 when: the goal is to see which ML Experiment items exist in a workspace.
Choose this operation when: a specific, already-identified ML Experiment item needs its display name or description changed.

### Fabric 470 — Items_CreateMLExperiment

This sibling creates a brand-new ML Experiment item rather than modifying an existing one.

Choose Fabric 470 when: no ML Experiment item exists yet for this purpose and a new one must be created.
Choose this operation when: an ML Experiment item already exists and only its display name or description needs to change.

### Fabric 471 — Items_DeleteMLExperiment

This sibling removes an ML Experiment item entirely rather than modifying its metadata.

Choose Fabric 471 when: the goal is to remove the ML Experiment item from the workspace.
Choose this operation when: the goal is to keep the ML Experiment item but change its display name or description.

### Fabric 472 — Items_GetMLExperiment

This sibling reads an ML Experiment item's current properties without changing them.

Choose Fabric 472 when: the goal is only to inspect the item's current display name, description, or other properties.
Choose this operation when: the goal is to change the item's display name or description.
