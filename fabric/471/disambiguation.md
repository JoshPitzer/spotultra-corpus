---
plane: Fabric
spotultra_id: "471"
operation_id: Items_DeleteMLExperiment
capability: ml/ml-experiment/delete
method: DELETE
path: /v1/workspaces/{workspaceId}/mlExperiments/{mlExperimentId}
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 471 — Items_DeleteMLExperiment

## Commonly confused with

### Fabric 469 — Items_ListMLExperiments

This sibling lists the ML Experiment items in a workspace rather than removing one.

Choose Fabric 469 when: the goal is to see which ML Experiment items exist in a workspace.
Choose this operation when: the goal is to remove one specific, already-identified ML Experiment item.

### Fabric 470 — Items_CreateMLExperiment

This sibling creates a new ML Experiment item — the inverse of deleting one.

Choose Fabric 470 when: the goal is to bring a new ML Experiment item into existence.
Choose this operation when: the goal is to remove an ML Experiment item that already exists.

### Fabric 472 — Items_GetMLExperiment

This sibling reads the properties of an ML Experiment item without removing it.

Choose Fabric 472 when: the goal is to inspect an ML Experiment item's current metadata.
Choose this operation when: the goal is to permanently or soft-remove the ML Experiment item, not merely read it.

### Fabric 473 — Items_UpdateMLExperiment

This sibling modifies an ML Experiment item's display name or description in place, leaving the item intact.

Choose Fabric 473 when: the goal is to rename or re-describe an ML Experiment item while keeping it.
Choose this operation when: the goal is to remove the ML Experiment item entirely.
