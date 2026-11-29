---
plane: Fabric
spotultra_id: "159"
operation_id: Items_CreateAzureDatabricksStorage
capability: azure-databricks-storages/azure-databricks-storage/create
method: POST
path: /v1/workspaces/{workspaceId}/azureDatabricksStorages
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 159 — Items_CreateAzureDatabricksStorage

## Commonly confused with

### Fabric 158 — Items_ListAzureDatabricksStorages

Sibling 158 reads and enumerates the AzureDatabricksStorage items that already exist in a workspace; it creates nothing.

Choose Fabric 158 when: you want to see the Azure Databricks storage items that already exist in a workspace.
Choose this operation when: you need to provision a new Azure Databricks storage item in a workspace.

### Fabric 160 — Items_DeleteAzureDatabricksStorage

Sibling 160 permanently or soft-removes an existing AzureDatabricksStorage item by ID; it does not add anything.

Choose Fabric 160 when: you need to remove an Azure Databricks storage item that already exists.
Choose this operation when: you need to bring a new Azure Databricks storage item into existence.

### Fabric 161 — Items_GetAzureDatabricksStorage

Sibling 161 reads the properties of one already-existing AzureDatabricksStorage item; it creates nothing.

Choose Fabric 161 when: you already have an Azure Databricks storage item and want its current properties.
Choose this operation when: the Azure Databricks storage item does not exist yet and needs to be created.

### Fabric 162 — Items_UpdateAzureDatabricksStorage

Sibling 162 changes the display name or description of an already-existing AzureDatabricksStorage item; it does not create new items.

Choose Fabric 162 when: you need to rename or re-describe an Azure Databricks storage item that already exists.
Choose this operation when: no Azure Databricks storage item exists yet and one must be created.

### Fabric 163 — Items_GetAzureDatabricksStorageDefinition

Sibling 163 retrieves the public definition of an existing AzureDatabricksStorage item; it does not create an item.

Choose Fabric 163 when: you need the definition content of an Azure Databricks storage item that already exists.
Choose this operation when: you need to create the Azure Databricks storage item in the first place, optionally with a definition supplied at creation time.

### Fabric 164 — Items_UpdateAzureDatabricksStorageDefinition

Sibling 164 overwrites the definition of an existing AzureDatabricksStorage item; it does not create the item itself.

Choose Fabric 164 when: an Azure Databricks storage item already exists and its definition content needs to be replaced.
Choose this operation when: the Azure Databricks storage item itself does not exist yet and needs to be created.
