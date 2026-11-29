---
plane: Fabric
spotultra_id: "164"
operation_id: Items_UpdateAzureDatabricksStorageDefinition
capability: azure-databricks-storages/azure-databricks-storage/update-definition
method: POST
path: /v1/workspaces/{workspaceId}/azureDatabricksStorages/{azureDatabricksStorageId}/updateDefinition
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 164 — Items_UpdateAzureDatabricksStorageDefinition

## Use this when

- You need to replace the definition content of an existing Azure Databricks storage item with a new version.
- You're pushing an updated configuration into an Azure Databricks storage item after editing its definition outside the workspace.
- You want to overwrite an item's definition and also refresh its metadata from an included `.platform` file in the same call.
- You need to restore an Azure Databricks storage item's definition to a previously exported version.
- You're synchronizing an Azure Databricks storage item's content with a source-controlled or git-integrated copy of its definition.
