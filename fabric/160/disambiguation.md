---
plane: Fabric
spotultra_id: "160"
operation_id: Items_DeleteAzureDatabricksStorage
capability: azure-databricks-storages/azure-databricks-storage/delete
method: DELETE
path: /v1/workspaces/{workspaceId}/azureDatabricksStorages/{azureDatabricksStorageId}
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 160 — Items_DeleteAzureDatabricksStorage

## Commonly confused with

### Fabric 158 — Items_ListAzureDatabricksStorages

Sibling 158 reads and enumerates all AzureDatabricksStorage items in a workspace; it removes nothing.

Choose Fabric 158 when: you want to see which Azure Databricks storage items exist in a workspace.
Choose this operation when: you already know which Azure Databricks storage item to remove and want it deleted.

### Fabric 159 — Items_CreateAzureDatabricksStorage

Sibling 159 brings a new AzureDatabricksStorage item into existence; it does not remove anything.

Choose Fabric 159 when: you need to provision a new Azure Databricks storage item.
Choose this operation when: you need an existing Azure Databricks storage item removed from the workspace.

### Fabric 161 — Items_GetAzureDatabricksStorage

Sibling 161 reads the properties of one AzureDatabricksStorage item without changing its existence.

Choose Fabric 161 when: you want to view an Azure Databricks storage item's current properties.
Choose this operation when: you want that Azure Databricks storage item removed, not just viewed.

### Fabric 162 — Items_UpdateAzureDatabricksStorage

Sibling 162 changes the display name or description of an existing AzureDatabricksStorage item but leaves it in place.

Choose Fabric 162 when: you need to rename or re-describe an Azure Databricks storage item while keeping it.
Choose this operation when: you want the Azure Databricks storage item gone, not modified.

### Fabric 163 — Items_GetAzureDatabricksStorageDefinition

Sibling 163 retrieves the definition content of an AzureDatabricksStorage item without removing it.

Choose Fabric 163 when: you need to read the definition content of an Azure Databricks storage item.
Choose this operation when: you want the Azure Databricks storage item itself removed from the workspace.

### Fabric 164 — Items_UpdateAzureDatabricksStorageDefinition

Sibling 164 overwrites the definition content of an existing AzureDatabricksStorage item but keeps the item itself.

Choose Fabric 164 when: you need to replace the definition content of an Azure Databricks storage item you're keeping.
Choose this operation when: you want the entire Azure Databricks storage item removed, not just its definition changed.
