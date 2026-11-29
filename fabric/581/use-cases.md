---
plane: Fabric
spotultra_id: "581"
operation_id: Items_CreateSemanticModel
capability: semantic-models/semantic-model/create
method: POST
path: /v1/workspaces/{workspaceId}/semanticModels
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 581 — Items_CreateSemanticModel

## 1. Deploying a semantic model from source control

A CI/CD pipeline exports a semantic model's TMDL definition from a development workspace and calls this operation to create the same model in a production Fabric workspace, polling the returned operation until provisioning finishes.

## 2. Creating a semantic model with a sensitivity label applied up front

A compliance-conscious team creates a new semantic model and specifies `sensitivityLabelSettings` in the request so the model carries the correct classification label from the moment it's created, rather than applying it afterward.

## 3. Organizing new models into a folder

A workspace owner who keeps semantic models organized by department passes a specific `folderId` when creating a new semantic model so it lands directly in the correct folder instead of the workspace root.
