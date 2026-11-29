---
plane: Fabric
spotultra_id: "162"
operation_id: Items_UpdateAzureDatabricksStorage
capability: azure-databricks-storages/azure-databricks-storage/update
method: PATCH
path: /v1/workspaces/{workspaceId}/azureDatabricksStorages/{azureDatabricksStorageId}
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 162 — Items_UpdateAzureDatabricksStorage

## Use this when

- You need to rename an existing Azure Databricks storage item to something clearer or more accurate.
- You want to update the description of an Azure Databricks storage item so its purpose is documented correctly.
- You're standardizing naming across a workspace and need to change how an Azure Databricks storage item is labeled.
- You need to correct an Azure Databricks storage item's display name or description after it was created with the wrong values.
