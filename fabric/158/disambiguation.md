---
plane: Fabric
spotultra_id: "158"
operation_id: Items_ListAzureDatabricksStorages
capability: azure-databricks-storages/azure-databricks-storage/list
method: GET
path: /v1/workspaces/{workspaceId}/azureDatabricksStorages
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 158 — Items_ListAzureDatabricksStorages

## Commonly confused with

### Fabric 159 — Items_CreateAzureDatabricksStorage

Sibling 159 creates a brand-new AzureDatabricksStorage item in the workspace; it does not read or enumerate existing items.

Choose Fabric 159 when: you need to provision a new Azure Databricks storage item in a workspace.
Choose this operation when: you want to see the Azure Databricks storage items that already exist in a workspace.

### Fabric 160 — Items_DeleteAzureDatabricksStorage

Sibling 160 removes one already-identified AzureDatabricksStorage item by its ID; it does not return any listing.

Choose Fabric 160 when: you already have an Azure Databricks storage item's ID and want it removed from the workspace.
Choose this operation when: you want to see which Azure Databricks storage items exist, not remove any of them.

### Fabric 161 — Items_GetAzureDatabricksStorage

Sibling 161 retrieves the properties of one specific AzureDatabricksStorage item by its ID; it returns a single item, not a collection.

Choose Fabric 161 when: you already know the ID of one Azure Databricks storage item and want its details.
Choose this operation when: you don't have a specific ID yet and want the full set of items in the workspace.

### Fabric 162 — Items_UpdateAzureDatabricksStorage

Sibling 162 changes the display name or description of one existing AzureDatabricksStorage item; it does not enumerate items.

Choose Fabric 162 when: you need to rename or re-describe an Azure Databricks storage item you've already identified.
Choose this operation when: you want to view the set of Azure Databricks storage items, not modify any of them.

### Fabric 163 — Items_GetAzureDatabricksStorageDefinition

Sibling 163 retrieves the full definition payload (the underlying parts) of one specific AzureDatabricksStorage item, not the workspace-level list of items.

Choose Fabric 163 when: you need the detailed definition content of one Azure Databricks storage item you've already identified.
Choose this operation when: you want to discover which Azure Databricks storage items exist in the workspace, not pull one item's definition content.

### Fabric 164 — Items_UpdateAzureDatabricksStorageDefinition

Sibling 164 overwrites the definition payload of one specific AzureDatabricksStorage item; it neither lists nor reads items.

Choose Fabric 164 when: you need to replace the definition content of an Azure Databricks storage item you've already identified.
Choose this operation when: you want to see what Azure Databricks storage items exist in the workspace, not change any item's content.
