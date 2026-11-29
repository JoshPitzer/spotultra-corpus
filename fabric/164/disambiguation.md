---
plane: Fabric
spotultra_id: "164"
operation_id: Items_UpdateAzureDatabricksStorageDefinition
capability: azure-databricks-storages/azure-databricks-storage/update-definition
method: POST
path: /v1/workspaces/{workspaceId}/azureDatabricksStorages/{azureDatabricksStorageId}/updateDefinition
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 164 — Items_UpdateAzureDatabricksStorageDefinition

## Commonly confused with

### Fabric 158 — Items_ListAzureDatabricksStorages

Sibling 158 enumerates all AzureDatabricksStorage items in a workspace at a property level; it does not touch any item's definition content.

Choose Fabric 158 when: you want to see which Azure Databricks storage items exist in a workspace.
Choose this operation when: you already have a specific item and need to replace its definition content.

### Fabric 159 — Items_CreateAzureDatabricksStorage

Sibling 159 brings a new AzureDatabricksStorage item into existence, optionally with an initial definition; it does not modify an existing item's definition.

Choose Fabric 159 when: the Azure Databricks storage item doesn't exist yet and needs to be created.
Choose this operation when: the item already exists and its definition content needs to be replaced.

### Fabric 160 — Items_DeleteAzureDatabricksStorage

Sibling 160 removes an AzureDatabricksStorage item entirely; it does not replace its definition content.

Choose Fabric 160 when: you want the Azure Databricks storage item removed from the workspace.
Choose this operation when: you want to keep the item but replace its definition content.

### Fabric 161 — Items_GetAzureDatabricksStorage

Sibling 161 reads only the item's top-level properties; it does not change the item's definition content.

Choose Fabric 161 when: you only need an Azure Databricks storage item's top-level properties.
Choose this operation when: you need to replace the item's definition content.

### Fabric 162 — Items_UpdateAzureDatabricksStorage

Sibling 162 changes the item's display name or description; it does not touch the item's definition content.

Choose Fabric 162 when: you need to change an Azure Databricks storage item's display name or description only.
Choose this operation when: you need to replace the item's underlying definition content.

### Fabric 163 — Items_GetAzureDatabricksStorageDefinition

Sibling 163 retrieves the item's current definition content rather than replacing it.

Choose Fabric 163 when: you need to read an Azure Databricks storage item's current definition content.
Choose this operation when: you need to replace the item's definition content with a new version.
