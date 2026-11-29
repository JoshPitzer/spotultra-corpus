---
plane: Fabric
spotultra_id: "159"
operation_id: Items_CreateAzureDatabricksStorage
capability: azure-databricks-storages/azure-databricks-storage/create
method: POST
path: /v1/workspaces/{workspaceId}/azureDatabricksStorages
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 159 — Items_CreateAzureDatabricksStorage

## 1. Standing up a new storage connection for a data team

A data platform team is onboarding a new Azure Databricks workload and needs a OneLake-backed storage item registered in their Fabric workspace. Creating an AzureDatabricksStorage item with a display name gives the team a place to reference for that connection going forward.

## 2. Provisioning an item pre-populated with a definition

An engineer has an existing AzureDatabricksStorage definition (its content parts) ready from a template or a prior export and wants the new item to start with that content rather than empty. Supplying the `definition` field at creation time populates it immediately.

## 3. Organizing new items directly into a target folder

A workspace is organized into folders by project, and a contributor wants a new Azure Databricks storage item to land in the correct project folder from the start rather than the workspace root. Passing `folderId` at creation places it there directly.
