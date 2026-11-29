---
plane: Fabric
spotultra_id: "164"
operation_id: Items_UpdateAzureDatabricksStorageDefinition
capability: azure-databricks-storages/azure-databricks-storage/update-definition
method: POST
path: /v1/workspaces/{workspaceId}/azureDatabricksStorages/{azureDatabricksStorageId}/updateDefinition
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 164 — Items_UpdateAzureDatabricksStorageDefinition

## 1. Pushing an edited configuration back into the workspace

An engineer has edited an Azure Databricks storage item's definition files locally and needs those changes applied back to the live item in the workspace. Updating the definition overwrites the item's content with the edited version.

## 2. Restoring a previously exported definition

After an unwanted change to an Azure Databricks storage item, an operator wants to restore it to a known-good definition that was exported earlier. Submitting that earlier definition as the update rolls the item's content back to that state.

## 3. Syncing metadata alongside a definition update

A team keeps an Azure Databricks storage item's definition and its `.platform` metadata file together in source control and wants both applied in one call when they deploy a change. Setting `updateMetadata` to `true` alongside the new definition applies the `.platform` file's metadata at the same time.
