---
plane: Fabric
spotultra_id: "444"
operation_id: Items_GetMirroredAzureDatabricksCatalogDefinition
capability: mirroring/mirrored-azure-databricks-catalog/get-definition
method: POST
path: /v1/workspaces/{workspaceId}/mirroredAzureDatabricksCatalogs/{mirroredAzureDatabricksCatalogId}/getDefinition
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 444 — Items_GetMirroredAzureDatabricksCatalogDefinition

## Commonly confused with

### Fabric 439 — Items_ListMirroredAzureDatabricksCatalogs

This sibling lists every mirrored Azure Databricks catalog in a workspace with only basic properties, not any one item's definition.

Choose Fabric 439 when: the goal is to see which mirrored Azure Databricks catalogs exist in a workspace.
Choose this operation when: the full definition content of one already-identified mirrored Azure Databricks catalog needs to be read.

### Fabric 440 — Items_CreateMirroredAzureDatabricksCatalog

This sibling creates a brand-new mirrored Azure Databricks catalog rather than reading an existing item's definition.

Choose Fabric 440 when: the goal is to bring a new mirrored Azure Databricks catalog into existence.
Choose this operation when: an existing mirrored Azure Databricks catalog's definition needs to be read.

### Fabric 441 — Items_DeleteMirroredAzureDatabricksCatalog

This sibling removes a mirrored Azure Databricks catalog entirely rather than reading its definition.

Choose Fabric 441 when: the mirrored Azure Databricks catalog should no longer exist at all.
Choose this operation when: the goal is to read an existing mirrored Azure Databricks catalog's definition content.

### Fabric 442 — Items_GetMirroredAzureDatabricksCatalog

This sibling retrieves the item's basic properties and metadata — catalog name, mirror status, sync details, SQL endpoint — rather than its definition.

Choose Fabric 442 when: only the basic properties of a mirrored Azure Databricks catalog are needed.
Choose this operation when: the item's full definition payload needs to be read.

### Fabric 443 — Items_UpdateMirroredAzureDatabricksCatalog

This sibling writes changes to a mirrored Azure Databricks catalog's basic metadata (display name, description, autoSync, mirroringMode, storage connection) rather than reading its definition.

Choose Fabric 443 when: the goal is to change a mirrored Azure Databricks catalog's basic metadata.
Choose this operation when: the goal is to read the item's current definition content without changing anything.

### Fabric 446 — Items_UpdateMirroredAzureDatabricksCatalogDefinition

This sibling writes a NEW definition, overwriting the item's current one, rather than reading the CURRENT definition.

Choose Fabric 446 when: the item's definition needs to be overwritten with new content.
Choose this operation when: the goal is to read the item's current definition, not replace it.

### Fabric 445 — Refresh_RefreshCatalogMetadata

This sibling triggers a metadata refresh action on the item's mirrored schema and table data rather than reading its definition.

Choose Fabric 445 when: the goal is to refresh the item's schema and table metadata from the Databricks source.
Choose this operation when: the goal is to read the item's current definition content, not refresh its mirrored metadata.
