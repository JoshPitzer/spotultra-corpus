---
plane: Fabric
spotultra_id: "446"
operation_id: Items_UpdateMirroredAzureDatabricksCatalogDefinition
capability: mirroring/mirrored-azure-databricks-catalog/update-definition
method: POST
path: /v1/workspaces/{workspaceId}/mirroredAzureDatabricksCatalogs/{mirroredAzureDatabricksCatalogId}/updateDefinition
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 446 — Items_UpdateMirroredAzureDatabricksCatalogDefinition

## Commonly confused with

### Fabric 439 — Items_ListMirroredAzureDatabricksCatalogs

This sibling lists every mirrored Azure Databricks catalog in a workspace with only basic properties, rather than writing a definition to one item.

Choose Fabric 439 when: the goal is to see which mirrored Azure Databricks catalogs exist in a workspace.
Choose this operation when: an already-identified mirrored Azure Databricks catalog's definition needs to be overwritten.

### Fabric 440 — Items_CreateMirroredAzureDatabricksCatalog

This sibling creates a brand-new mirrored Azure Databricks catalog item — optionally with an initial definition — rather than replacing the definition of one that already exists.

Choose Fabric 440 when: the goal is to bring a new mirrored Azure Databricks catalog into existence.
Choose this operation when: an existing mirrored Azure Databricks catalog's definition needs to be overwritten.

### Fabric 441 — Items_DeleteMirroredAzureDatabricksCatalog

This sibling removes a mirrored Azure Databricks catalog entirely rather than replacing its definition.

Choose Fabric 441 when: the mirrored Azure Databricks catalog should no longer exist at all.
Choose this operation when: the mirrored Azure Databricks catalog should keep existing, with its definition replaced.

### Fabric 442 — Items_GetMirroredAzureDatabricksCatalog

This sibling reads the item's basic properties and metadata rather than writing a new definition.

Choose Fabric 442 when: only the basic properties of a mirrored Azure Databricks catalog need to be read.
Choose this operation when: the item's definition needs to be overwritten with new content.

### Fabric 443 — Items_UpdateMirroredAzureDatabricksCatalog

This sibling writes changes to a mirrored Azure Databricks catalog's basic metadata (display name, description, autoSync, mirroringMode, storage connection) rather than replacing its full definition.

Choose Fabric 443 when: only the display name, description, autoSync, mirroringMode, or storage connection need to change.
Choose this operation when: the item's full definition content needs to be overwritten wholesale.

### Fabric 444 — Items_GetMirroredAzureDatabricksCatalogDefinition

This sibling reads the item's CURRENT definition without changing it, rather than writing a NEW one.

Choose Fabric 444 when: the goal is to read the item's current definition, for example as a baseline before changing it.
Choose this operation when: the goal is to overwrite the item's definition with new content.

### Fabric 445 — Refresh_RefreshCatalogMetadata

This sibling triggers a metadata refresh action on the item's mirrored schema and table data rather than writing a new definition.

Choose Fabric 445 when: the goal is to refresh the item's schema and table metadata from the Databricks source.
Choose this operation when: the goal is to overwrite the item's definition content with a new payload.
