---
plane: Fabric
spotultra_id: "475"
operation_id: Items_CreateMLModel
capability: ml/ml-model/create
method: POST
path: /v1/workspaces/{workspaceId}/mlModels
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 475 — Items_CreateMLModel

## Use this when

- You need to register a brand-new machine learning model item in a Fabric workspace.
- You want the new model placed into a specific folder within the workspace, rather than at the workspace root.
- You want to apply a sensitivity label to the model at the moment it's created.
- You have contributor access to the workspace and are setting up a place to track a model going forward.
- You're prepared for the creation to run as a long-running operation and are able to poll for completion if it doesn't complete immediately.
- Your workspace is on a supported Fabric capacity and you're ready to register the item (rather than upload a model definition, which this operation does not support).
