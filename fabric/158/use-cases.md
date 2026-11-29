---
plane: Fabric
spotultra_id: "158"
operation_id: Items_ListAzureDatabricksStorages
capability: azure-databricks-storages/azure-databricks-storage/list
method: GET
path: /v1/workspaces/{workspaceId}/azureDatabricksStorages
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 158 — Items_ListAzureDatabricksStorages

## 1. Auditing a workspace's Azure Databricks storage connections

A workspace administrator wants a complete picture of every OneLake-backed Azure Databricks storage item connected to a workspace before a governance review. Listing the items returns each one's display name, description, and folder placement in a single pass, without needing to already know any item's ID.

## 2. Locating an item's ID before acting on it

An engineer needs to update or delete a specific Azure Databricks storage item but only knows it by its display name. Listing the workspace's items lets them match the display name to its `id`, which the get, update, delete, and definition operations then require.

## 3. Scoping a folder's contents during workspace reorganization

Someone reorganizing a workspace's folder structure wants to know which Azure Databricks storage items live directly in a particular folder versus its subfolders. Using `rootFolderId` together with the `recursive` flag returns exactly the items in that folder's scope.
