---
plane: Fabric
spotultra_id: "160"
operation_id: Items_DeleteAzureDatabricksStorage
capability: azure-databricks-storages/azure-databricks-storage/delete
method: DELETE
path: /v1/workspaces/{workspaceId}/azureDatabricksStorages/{azureDatabricksStorageId}
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 160 — Items_DeleteAzureDatabricksStorage

## 1. Retiring an unused storage connection

A workspace contributor notices an Azure Databricks storage item that no longer maps to any active workload and wants it removed to keep the workspace clean. Deleting the item by its ID takes it out of the workspace.

## 2. Recovering from a soft delete window

An administrator wants to remove an Azure Databricks storage item but keep the option to bring it back if it turns out to still be needed. Calling delete without `hardDelete` soft-deletes the item where the item type supports it, preserving a recovery path.

## 3. Permanently purging a decommissioned item

A team is decommissioning a project and needs its Azure Databricks storage item gone for good, with no possibility of recovery, to satisfy a data-retention requirement. Setting `hardDelete` to `true` performs a permanent, unrecoverable deletion.
