---
plane: Fabric
spotultra_id: "477"
operation_id: Items_GetMLModel
capability: ml/ml-model/get
method: GET
path: /v1/workspaces/{workspaceId}/mlModels/{mlModelId}
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 477 — Items_GetMLModel

## Use this when

- You already know an ML Model's ID and want its current display name, description, or other properties.
- You want to confirm a specific model still exists in a workspace before referencing it elsewhere.
- You need to check a model's current sensitivity label or applied tags.
- You want to look up a single model's details without pulling the full list of models in the workspace.
- You have read access to a specific model and want to inspect it without needing write permissions.
