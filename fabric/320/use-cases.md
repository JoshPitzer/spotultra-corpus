---
plane: Fabric
spotultra_id: "320"
operation_id: Items_CreateGraphModel
capability: graph/graph-model/create
method: POST
path: /v1/workspaces/{workspaceId}/graphModels
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 320 — Items_CreateGraphModel

## 1. Starting a new graph modeling project

A team wants to begin modeling relationships between customers, products, and transactions as a graph. They create a new, empty GraphModel item in their workspace with a display name and description, giving them a place to build out the node types, edge types, and data sources afterward.

## 2. Creating a graph model from an existing definition

A team has already authored a graph model's definition — its node types, edges, data sources, and styling — as part of a CI/CD or migration workflow, and wants to bring it into a new workspace in one step. They create the GraphModel with the full public definition supplied inline, so the item is created already populated with its structure.

## 3. Organizing a new graph model into a project folder

A workspace uses folders to separate items by project, and a new graph model needs to belong to a specific one from the start rather than sitting at the workspace root. Creating it with a target `folderId` places it directly into the intended folder.
