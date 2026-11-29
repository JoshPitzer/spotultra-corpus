---
plane: Fabric
spotultra_id: "475"
operation_id: Items_CreateMLModel
capability: ml/ml-model/create
method: POST
path: /v1/workspaces/{workspaceId}/mlModels
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 475 — Items_CreateMLModel

## 1. Registering a newly trained model

A data scientist has finished training a model outside of Fabric's experiment tracking and wants a place in the workspace to register and track it going forward. Creating an ML Model item with a display name and description gives the model a home in the workspace.

## 2. Setting up a model placeholder inside a project folder

A team organizes its workspace items by project using folders and wants a new model item filed under the correct project folder from the start. Supplying that folder's ID as `folderId` at creation time places the model there directly.

## 3. Creating a model with a sensitivity label applied

An organization requires that any registered model in a regulated workspace carry a sensitivity label from the moment it's created. Supplying `sensitivityLabelSettings` in the create request applies the label as part of registering the new ML Model.
