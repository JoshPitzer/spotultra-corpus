---
plane: Fabric
spotultra_id: "163"
operation_id: Items_GetAzureDatabricksStorageDefinition
capability: azure-databricks-storages/azure-databricks-storage/get-definition
method: POST
path: /v1/workspaces/{workspaceId}/azureDatabricksStorages/{azureDatabricksStorageId}/getDefinition
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 163 — Items_GetAzureDatabricksStorageDefinition

## 1. Exporting a definition to use as a template

An engineer has an Azure Databricks storage item configured the way they want and wants to reuse its definition when creating similar items in other workspaces. Retrieving the definition returns its parts, which can then be supplied when creating a new item.

## 2. Troubleshooting an item's configuration

A support engineer is investigating unexpected behavior tied to a specific Azure Databricks storage item and needs to see its underlying definition content, not just its display name and description, to understand how it's configured.

## 3. Backing up a definition before an update

Before overwriting an Azure Databricks storage item's definition, a careful operator wants to capture its current definition content as a backup in case the change needs to be reverted. Retrieving the current definition first preserves that snapshot.
