---
plane: Fabric
spotultra_id: "469"
operation_id: Items_ListMLExperiments
capability: ml/ml-experiment/list
method: GET
path: /v1/workspaces/{workspaceId}/mlExperiments
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 469 — Items_ListMLExperiments

## Commonly confused with

### Fabric 470 — Items_CreateMLExperiment

This sibling creates a brand-new ML Experiment item in the workspace rather than listing existing ones.

Choose Fabric 470 when: the goal is to bring a new ML Experiment item into existence in a workspace.
Choose this operation when: the goal is to see the ML Experiment items that already exist in a workspace.

### Fabric 471 — Items_DeleteMLExperiment

This sibling permanently or soft-removes one existing ML Experiment item rather than listing them.

Choose Fabric 471 when: the goal is to remove an ML Experiment item that is no longer needed.
Choose this operation when: the goal is to enumerate the ML Experiment items in a workspace, not remove any of them.

### Fabric 472 — Items_GetMLExperiment

This sibling retrieves the properties of exactly ONE ML Experiment item, identified by its ID, rather than every experiment in the workspace.

Choose Fabric 472 when: the ML Experiment item's ID is already known and only that one item's details are needed.
Choose this operation when: the full set of ML Experiment items in a workspace (or folder) needs to be discovered or enumerated.

### Fabric 473 — Items_UpdateMLExperiment

This sibling changes the display name or description of one existing ML Experiment item rather than listing them.

Choose Fabric 473 when: the goal is to rename or re-describe an ML Experiment item that already exists.
Choose this operation when: the goal is to see which ML Experiment items exist, not to change any of them.
