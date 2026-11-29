---
plane: Fabric
spotultra_id: "158"
operation_id: Items_ListAzureDatabricksStorages
capability: azure-databricks-storages/azure-databricks-storage/list
method: GET
path: /v1/workspaces/{workspaceId}/azureDatabricksStorages
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 158 — Items_ListAzureDatabricksStorages

## Use this when

- You want to see every Azure Databricks storage item that exists in a given Fabric workspace.
- You need to enumerate Azure Databricks storage items inside a specific folder, with or without its nested subfolders.
- You're building an inventory or audit of the OneLake-backed Azure Databricks storage connections in a workspace.
- You need to page through a large number of Azure Databricks storage items using a continuation token.
- You want to find the ID of an Azure Databricks storage item by browsing the workspace rather than already knowing it.
