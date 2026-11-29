---
plane: Fabric
spotultra_id: "162"
operation_id: Items_UpdateAzureDatabricksStorage
capability: azure-databricks-storages/azure-databricks-storage/update
method: PATCH
path: /v1/workspaces/{workspaceId}/azureDatabricksStorages/{azureDatabricksStorageId}
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 162 — Items_UpdateAzureDatabricksStorage

## Commonly confused with

### Fabric 158 — Items_ListAzureDatabricksStorages

Sibling 158 enumerates all AzureDatabricksStorage items in a workspace; it changes nothing.

Choose Fabric 158 when: you want to see which Azure Databricks storage items exist in a workspace.
Choose this operation when: you already have a specific Azure Databricks storage item and need to rename or re-describe it.

### Fabric 159 — Items_CreateAzureDatabricksStorage

Sibling 159 brings a new AzureDatabricksStorage item into existence; it does not modify an existing one.

Choose Fabric 159 when: the Azure Databricks storage item doesn't exist yet and needs to be created.
Choose this operation when: the Azure Databricks storage item already exists and its display name or description needs to change.

### Fabric 160 — Items_DeleteAzureDatabricksStorage

Sibling 160 removes an AzureDatabricksStorage item entirely; it does not change its properties.

Choose Fabric 160 when: you want the Azure Databricks storage item removed, not modified.
Choose this operation when: you want to keep the Azure Databricks storage item but change its name or description.

### Fabric 161 — Items_GetAzureDatabricksStorage

Sibling 161 only reads an AzureDatabricksStorage item's current properties; it makes no changes.

Choose Fabric 161 when: you only want to view an Azure Databricks storage item's current properties.
Choose this operation when: you need to actually change the item's display name or description.

### Fabric 163 — Items_GetAzureDatabricksStorageDefinition

Sibling 163 retrieves the item's definition content; it does not change the item's display name or description.

Choose Fabric 163 when: you need to read an Azure Databricks storage item's definition content.
Choose this operation when: you need to change the item's display name or description, not its definition.

### Fabric 164 — Items_UpdateAzureDatabricksStorageDefinition

Sibling 164 overwrites the item's definition content, not its display name or description.

Choose Fabric 164 when: you need to replace an Azure Databricks storage item's definition content.
Choose this operation when: you need to change the item's display name or description, leaving its definition untouched.
