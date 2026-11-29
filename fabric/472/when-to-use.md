---
plane: Fabric
spotultra_id: "472"
operation_id: Items_GetMLExperiment
capability: ml/ml-experiment/get
method: GET
path: /v1/workspaces/{workspaceId}/mlExperiments/{mlExperimentId}
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 472 — Items_GetMLExperiment

## Use this when

- You already know an ML Experiment item's ID and need to check its current display name, description, or other properties.
- You want to confirm an ML Experiment item still exists before referencing it in another operation.
- You need the internal MLflow experiment ID tied to a specific ML Experiment item.
- You want to see which folder or sensitivity label an ML Experiment item currently has.
- You're refreshing a cached view of one specific experiment's metadata after a change was made elsewhere.
