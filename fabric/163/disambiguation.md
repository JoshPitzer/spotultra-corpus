---
plane: Fabric
spotultra_id: "163"
operation_id: Items_GetAzureDatabricksStorageDefinition
capability: azure-databricks-storages/azure-databricks-storage/get-definition
method: POST
path: /v1/workspaces/{workspaceId}/azureDatabricksStorages/{azureDatabricksStorageId}/getDefinition
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 163 — Items_GetAzureDatabricksStorageDefinition

## Commonly confused with

### Fabric 158 — Items_ListAzureDatabricksStorages

Sibling 158 enumerates all AzureDatabricksStorage items in a workspace at a property level; it doesn't return any single item's definition content.

Choose Fabric 158 when: you want to see which Azure Databricks storage items exist in a workspace.
Choose this operation when: you already have a specific item and need its full definition content.

### Fabric 159 — Items_CreateAzureDatabricksStorage

Sibling 159 brings a new AzureDatabricksStorage item into existence, optionally supplying a definition at creation time; it does not read an existing item's definition.

Choose Fabric 159 when: the Azure Databricks storage item doesn't exist yet and needs to be created.
Choose this operation when: the item already exists and you need to retrieve its current definition content.

### Fabric 160 — Items_DeleteAzureDatabricksStorage

Sibling 160 removes an AzureDatabricksStorage item entirely; it does not return any definition content.

Choose Fabric 160 when: you want the Azure Databricks storage item removed from the workspace.
Choose this operation when: you want to read the item's definition content, not remove the item.

### Fabric 161 — Items_GetAzureDatabricksStorage

Sibling 161 returns only the item's top-level properties (display name, description, folder, and similar); it does not return the definition's parts.

Choose Fabric 161 when: you only need an Azure Databricks storage item's top-level properties.
Choose this operation when: you need the item's full definition content, not just its top-level properties.

### Fabric 162 — Items_UpdateAzureDatabricksStorage

Sibling 162 changes the item's display name or description; it does not read or return the definition content.

Choose Fabric 162 when: you need to change an Azure Databricks storage item's display name or description.
Choose this operation when: you need to read the item's definition content, not change its name or description.

### Fabric 164 — Items_UpdateAzureDatabricksStorageDefinition

Sibling 164 overwrites the item's definition content rather than retrieving it.

Choose Fabric 164 when: you need to replace an Azure Databricks storage item's definition content.
Choose this operation when: you need to read the item's current definition content, not change it.
