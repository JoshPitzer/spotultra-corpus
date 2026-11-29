---
plane: Fabric
spotultra_id: "473"
operation_id: Items_UpdateMLExperiment
capability: ml/ml-experiment/update
method: PATCH
path: /v1/workspaces/{workspaceId}/mlExperiments/{mlExperimentId}
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 473 — Items_UpdateMLExperiment

## Use this when

- You want to rename an existing ML Experiment item to better reflect its purpose.
- You want to add or change the description on an ML Experiment item without recreating it.
- A naming convention changed and existing experiment items need their display names brought in line with it.
- You need to correct a typo or outdated wording in an experiment's display name or description.
- You're doing routine housekeeping on ML Experiment item metadata across a workspace, one item at a time.
