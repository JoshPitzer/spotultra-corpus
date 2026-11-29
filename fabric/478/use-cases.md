---
plane: Fabric
spotultra_id: "478"
operation_id: Items_UpdateMLModel
capability: ml/ml-model/update
method: PATCH
path: /v1/workspaces/{workspaceId}/mlModels/{mlModelId}
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 478 — Items_UpdateMLModel

## 1. Refreshing an outdated model description

A model's description still refers to an old training dataset that's no longer used. Updating the model's `description` field brings the documentation in line with the model's current state.

## 2. Recording a model's status in its description

A team wants to note in a model's description that it's now deprecated in favor of a newer version, without deleting or renaming the item. Updating the description communicates this to anyone who looks up the model.

## 3. Adding operational notes to a registered model

An owner wants to add a short note about who to contact for questions about a specific model. Updating the model's description with that contact information keeps it visible on the item itself.
