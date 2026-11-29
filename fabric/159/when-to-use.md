---
plane: Fabric
spotultra_id: "159"
operation_id: Items_CreateAzureDatabricksStorage
capability: azure-databricks-storages/azure-databricks-storage/create
method: POST
path: /v1/workspaces/{workspaceId}/azureDatabricksStorages
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 159 — Items_CreateAzureDatabricksStorage

## Use this when

- You need to provision a brand-new Azure Databricks storage item in a Fabric workspace.
- You want to create an Azure Databricks storage item and place it in a specific folder rather than the workspace root.
- You want to create an Azure Databricks storage item with its public definition already populated, instead of creating it empty.
- You need to give a new Azure Databricks storage item a description or a sensitivity label at the moment it's created.
- You want to kick off creation and track its progress separately because provisioning may take time.
