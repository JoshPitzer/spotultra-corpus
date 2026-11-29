---
plane: Fabric
spotultra_id: "161"
operation_id: Items_GetAzureDatabricksStorage
capability: azure-databricks-storages/azure-databricks-storage/get
method: GET
path: /v1/workspaces/{workspaceId}/azureDatabricksStorages/{azureDatabricksStorageId}
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 161 — Items_GetAzureDatabricksStorage

## 1. Confirming an item's current details before making a change

Before renaming or deleting an Azure Databricks storage item, an engineer wants to double-check its current display name, description, and folder to be sure they've identified the right item. Getting the item by ID returns its up-to-date properties.

## 2. Checking sensitivity label assignment on a specific item

A compliance reviewer needs to know whether a particular Azure Databricks storage item has a sensitivity label applied. Retrieving the item by its ID returns its `sensitivityLabel` field alongside its other properties.

## 3. Verifying a newly created item landed correctly

After creating an Azure Databricks storage item, someone wants to confirm it was placed in the intended folder and has the display name and description they specified. Fetching the item by its returned ID confirms the properties as stored.
