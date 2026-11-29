---
plane: Fabric
spotultra_id: "162"
operation_id: Items_UpdateAzureDatabricksStorage
capability: azure-databricks-storages/azure-databricks-storage/update
method: PATCH
path: /v1/workspaces/{workspaceId}/azureDatabricksStorages/{azureDatabricksStorageId}
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 162 — Items_UpdateAzureDatabricksStorage

## 1. Correcting a typo in an item's display name

A workspace member notices an Azure Databricks storage item was created with a misspelled display name and wants it fixed without recreating the item. Updating the item with a corrected `displayName` changes the name in place.

## 2. Documenting an item's purpose after the fact

An Azure Databricks storage item was created quickly without a description, and a teammate now wants to record what it's used for so others understand its purpose. Updating the item's `description` adds that documentation.

## 3. Renaming items to match a new naming convention

A team is standardizing how Fabric items are named across their workspace and needs to rename an existing Azure Databricks storage item to match the new convention. Updating the `displayName` brings the item in line with the standard.
