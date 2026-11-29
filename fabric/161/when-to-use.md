---
plane: Fabric
spotultra_id: "161"
operation_id: Items_GetAzureDatabricksStorage
capability: azure-databricks-storages/azure-databricks-storage/get
method: GET
path: /v1/workspaces/{workspaceId}/azureDatabricksStorages/{azureDatabricksStorageId}
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 161 — Items_GetAzureDatabricksStorage

## Use this when

- You already have an Azure Databricks storage item's ID and want its current display name, description, and other properties.
- You need to confirm an Azure Databricks storage item still exists and check its details before acting on it.
- You want to check which folder an Azure Databricks storage item is currently placed in.
- You need to see the sensitivity label or default identity currently applied to a specific Azure Databricks storage item.
- You want to verify the details of an Azure Databricks storage item you just created or updated.
