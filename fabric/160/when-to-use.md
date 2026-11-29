---
plane: Fabric
spotultra_id: "160"
operation_id: Items_DeleteAzureDatabricksStorage
capability: azure-databricks-storages/azure-databricks-storage/delete
method: DELETE
path: /v1/workspaces/{workspaceId}/azureDatabricksStorages/{azureDatabricksStorageId}
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 160 — Items_DeleteAzureDatabricksStorage

## Use this when

- You need to remove an Azure Databricks storage item that's no longer needed in a workspace.
- You want an Azure Databricks storage item soft-deleted so it can potentially be recovered later.
- You need to permanently and irrecoverably delete an Azure Databricks storage item.
- You're cleaning up unused OneLake-backed Azure Databricks storage connections as part of workspace maintenance.
- You need to remove an Azure Databricks storage item you've already identified by its ID before recreating it fresh.
