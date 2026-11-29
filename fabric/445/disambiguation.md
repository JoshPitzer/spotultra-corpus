---
plane: Fabric
spotultra_id: "445"
operation_id: Refresh_RefreshCatalogMetadata
capability: mirroring/mirrored-azure-databricks-catalog/refresh-catalog-metadata
method: POST
path: /v1/workspaces/{workspaceId}/mirroredAzureDatabricksCatalogs/{mirroredAzureDatabricksCatalogId}/refreshCatalogMetadata
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 445 — Refresh_RefreshCatalogMetadata

## Commonly confused with

### Fabric 439 — Items_ListMirroredAzureDatabricksCatalogs

This sibling lists every mirrored Azure Databricks catalog in a workspace rather than refreshing one item's metadata.

Choose Fabric 439 when: the goal is to see which mirrored Azure Databricks catalogs exist in a workspace.
Choose this operation when: a specific, already-identified mirrored Azure Databricks catalog's schema and table metadata needs to be refreshed from the Databricks source now.

### Fabric 440 — Items_CreateMirroredAzureDatabricksCatalog

This sibling creates a brand-new mirrored Azure Databricks catalog rather than refreshing an existing item's metadata.

Choose Fabric 440 when: the goal is to bring a new mirrored Azure Databricks catalog into existence.
Choose this operation when: an existing mirrored Azure Databricks catalog's metadata needs to be refreshed.

### Fabric 441 — Items_DeleteMirroredAzureDatabricksCatalog

This sibling removes a mirrored Azure Databricks catalog entirely rather than refreshing its metadata.

Choose Fabric 441 when: the mirrored Azure Databricks catalog itself should be deleted.
Choose this operation when: the mirrored Azure Databricks catalog should keep existing, with just its metadata refreshed.

### Fabric 442 — Items_GetMirroredAzureDatabricksCatalog

This sibling reads a mirrored Azure Databricks catalog's current basic properties without refreshing anything.

Choose Fabric 442 when: the goal is only to read the item's current basic properties, not trigger a refresh.
Choose this operation when: the goal is to refresh the item's schema and table metadata from the Databricks source now.

### Fabric 443 — Items_UpdateMirroredAzureDatabricksCatalog

This sibling writes changes to a mirrored Azure Databricks catalog's basic metadata (display name, description, autoSync, mirroringMode, storage connection) rather than refreshing the mirrored schema/table metadata against the source.

Choose Fabric 443 when: the goal is to change a property value such as autoSync, mirroringMode, displayName, or description.
Choose this operation when: the goal is to refresh the item's schema and table metadata from the Databricks source now, without changing any property values.

### Fabric 444 — Items_GetMirroredAzureDatabricksCatalogDefinition

This sibling reads the item's current definition payload rather than refreshing its mirrored metadata.

Choose Fabric 444 when: the goal is to read the item's current definition content.
Choose this operation when: the goal is to refresh the item's schema and table metadata from the Databricks source.

### Fabric 446 — Items_UpdateMirroredAzureDatabricksCatalogDefinition

This sibling writes a new definition payload for the item rather than refreshing its mirrored schema and table metadata.

Choose Fabric 446 when: the goal is to overwrite the item's definition content with a new payload.
Choose this operation when: the goal is to refresh the item's mirrored schema and table metadata from the Databricks source.
