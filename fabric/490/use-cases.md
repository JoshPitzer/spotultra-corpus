---
plane: Fabric
spotultra_id: "490"
operation_id: Items_CreateMountedDataFactory
capability: data-factory/mounted-data-factory/create
method: POST
path: /v1/workspaces/{workspaceId}/mountedDataFactories
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 490 — Items_CreateMountedDataFactory

## 1. Onboarding an existing Azure Data Factory into Fabric

A team already runs pipelines in Azure Data Factory and wants that factory visible and manageable from within their Fabric workspace. They call this operation with a display name and the definition pointing at the existing factory's subscription, resource group, and factory name, mounting it as a new item.

## 2. Organizing a new mounted data factory into a folder

An administrator is setting up a workspace with a folder structure and wants the newly mounted data factory to land directly in the correct folder rather than at the workspace root. They call this operation, supplying the target `folderId` along with the display name and definition.

## 3. Labeling a mounted data factory at creation time

A person creating a mounted data factory for a workspace subject to data-sensitivity policy wants the correct sensitivity label applied from the outset. They call this operation, including `sensitivityLabelSettings` in the request alongside the display name and definition.
