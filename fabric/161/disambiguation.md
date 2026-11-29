---
plane: Fabric
spotultra_id: "161"
operation_id: Items_GetAzureDatabricksStorage
capability: azure-databricks-storages/azure-databricks-storage/get
method: GET
path: /v1/workspaces/{workspaceId}/azureDatabricksStorages/{azureDatabricksStorageId}
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 161 — Items_GetAzureDatabricksStorage

## Commonly confused with

### Fabric 158 — Items_ListAzureDatabricksStorages

Sibling 158 enumerates all AzureDatabricksStorage items in a workspace as a collection; it doesn't target one item you already know.

Choose Fabric 158 when: you don't yet know which Azure Databricks storage item you need and want to browse the workspace's items.
Choose this operation when: you already have a specific Azure Databricks storage item's ID and want its properties.

### Fabric 159 — Items_CreateAzureDatabricksStorage

Sibling 159 brings a new AzureDatabricksStorage item into existence; it does not read an existing one.

Choose Fabric 159 when: the Azure Databricks storage item doesn't exist yet and needs to be created.
Choose this operation when: the Azure Databricks storage item already exists and you want its properties.

### Fabric 160 — Items_DeleteAzureDatabricksStorage

Sibling 160 removes an AzureDatabricksStorage item by ID; it does not return its properties.

Choose Fabric 160 when: you want the Azure Databricks storage item removed from the workspace.
Choose this operation when: you want to read the Azure Databricks storage item's current properties, not remove it.

### Fabric 162 — Items_UpdateAzureDatabricksStorage

Sibling 162 changes the display name or description of an AzureDatabricksStorage item rather than only reading them.

Choose Fabric 162 when: you need to change an Azure Databricks storage item's display name or description.
Choose this operation when: you only want to view the item's current properties, not change them.

### Fabric 163 — Items_GetAzureDatabricksStorageDefinition

Sibling 163 retrieves the item's full definition payload (its underlying content parts), not just its top-level properties.

Choose Fabric 163 when: you need the detailed definition content of an Azure Databricks storage item.
Choose this operation when: you only need the item's top-level properties, such as its display name, description, or folder.

### Fabric 164 — Items_UpdateAzureDatabricksStorageDefinition

Sibling 164 overwrites the item's definition content; it does not read the item's properties.

Choose Fabric 164 when: you need to replace an Azure Databricks storage item's definition content.
Choose this operation when: you only want to read the item's current properties.
