---
plane: Fabric
spotultra_id: "474"
operation_id: Items_ListMLModels
capability: ml/ml-model/list
method: GET
path: /v1/workspaces/{workspaceId}/mlModels
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 474 — Items_ListMLModels

## 1. Auditing a workspace's registered models

A data science lead wants to know every ML Model item registered in a team's workspace before a governance review. Listing the workspace's ML Models, recursively across its folders, gives a complete inventory to review.

## 2. Checking whether a model name is already taken

Before registering a new model, an engineer wants to avoid a naming collision. Listing the existing ML Models in the target workspace lets them confirm the intended display name isn't already in use.

## 3. Browsing models inside one project folder

A workspace organizes its items into folders per project, and someone wants to see only the ML Models filed under one specific folder. Supplying that folder's ID as `rootFolderId` narrows the listing to models in that folder.
