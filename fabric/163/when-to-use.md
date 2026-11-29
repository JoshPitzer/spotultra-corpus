---
plane: Fabric
spotultra_id: "163"
operation_id: Items_GetAzureDatabricksStorageDefinition
capability: azure-databricks-storages/azure-databricks-storage/get-definition
method: POST
path: /v1/workspaces/{workspaceId}/azureDatabricksStorages/{azureDatabricksStorageId}/getDefinition
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 163 — Items_GetAzureDatabricksStorageDefinition

## Use this when

- You need the full definition content of an Azure Databricks storage item, not just its display name and description.
- You want to export an Azure Databricks storage item's definition so it can be reused as a template for creating another item.
- You're inspecting the underlying parts of an Azure Databricks storage item to understand or troubleshoot its configuration.
- You need to capture an Azure Databricks storage item's current definition before making changes to it.
- You want to compare an Azure Databricks storage item's definition against source control or a git-integrated copy.
