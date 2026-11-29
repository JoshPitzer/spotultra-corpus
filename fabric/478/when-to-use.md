---
plane: Fabric
spotultra_id: "478"
operation_id: Items_UpdateMLModel
capability: ml/ml-model/update
method: PATCH
path: /v1/workspaces/{workspaceId}/mlModels/{mlModelId}
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 478 — Items_UpdateMLModel

## Use this when

- You need to change the description of an ML Model that already exists.
- Documentation for a model is out of date and you want to refresh its description in place.
- You want to record new notes about a model's purpose or status without touching its name or any other item.
- You have read and write permissions for a specific model and need to update just its description field.
