---
plane: Fabric
spotultra_id: "471"
operation_id: Items_DeleteMLExperiment
capability: ml/ml-experiment/delete
method: DELETE
path: /v1/workspaces/{workspaceId}/mlExperiments/{mlExperimentId}
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 471 — Items_DeleteMLExperiment

## Use this when

- An ML Experiment item is no longer needed and you want it removed from the workspace.
- You're cleaning up test or throwaway experiments created during exploration and want them gone.
- You want the option to recover an experiment later, so a soft delete (the default) is appropriate rather than a permanent one.
- You need to permanently and irreversibly destroy an ML Experiment item, in which case you would set `hardDelete` to true.
- You're decommissioning a completed ML project and removing the experiment containers that tracked its training runs.
