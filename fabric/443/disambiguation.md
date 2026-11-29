---
plane: Fabric
spotultra_id: "443"
operation_id: Items_UpdateMirroredAzureDatabricksCatalog
capability: mirroring/mirrored-azure-databricks-catalog/update
method: PATCH
path: /v1/workspaces/{workspaceId}/mirroredAzureDatabricksCatalogs/{mirroredAzureDatabricksCatalogId}
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 443 — Items_UpdateMirroredAzureDatabricksCatalog

## Commonly confused with

### Fabric 439 — Items_ListMirroredAzureDatabricksCatalogs

This sibling lists the mirrored Azure Databricks catalogs in a workspace rather than changing one.

Choose Fabric 439 when: the goal is to see which mirrored Azure Databricks catalogs exist, for example to find the ID of the one to update.
Choose this operation when: a specific, already-identified mirrored Azure Databricks catalog's metadata or mirroring settings need to change.

### Fabric 440 — Items_CreateMirroredAzureDatabricksCatalog

This sibling brings a brand-new mirrored Azure Databricks catalog into existence rather than modifying one that already exists.

Choose Fabric 440 when: the goal is to create a new mirrored Azure Databricks catalog.
Choose this operation when: an existing mirrored Azure Databricks catalog needs its metadata or mirroring settings changed.

### Fabric 441 — Items_DeleteMirroredAzureDatabricksCatalog

This sibling removes a mirrored Azure Databricks catalog entirely rather than modifying it in place.

Choose Fabric 441 when: the mirrored Azure Databricks catalog should no longer exist at all.
Choose this operation when: the mirrored Azure Databricks catalog should keep existing, with only its metadata or mirroring settings changed.

### Fabric 442 — Items_GetMirroredAzureDatabricksCatalog

This sibling reads a mirrored Azure Databricks catalog's current properties without changing anything.

Choose Fabric 442 when: the goal is only to read the current properties.
Choose this operation when: the goal is to change the item's display name, description, autoSync, mirroringMode, or storage connection.

### Fabric 444 — Items_GetMirroredAzureDatabricksCatalogDefinition

This sibling retrieves the item's full definition payload rather than updating its basic metadata; the catalog name and Databricks workspace connection live in the definition/creation configuration, not in this operation's update payload.

Choose Fabric 444 when: the item's full definition content needs to be read.
Choose this operation when: only the display name, description, autoSync, mirroringMode, or storage connection need to change.

### Fabric 446 — Items_UpdateMirroredAzureDatabricksCatalogDefinition

This sibling replaces the item's full definition payload rather than updating its basic metadata through this narrower update payload.

Choose Fabric 446 when: the item's full definition content needs to be overwritten.
Choose this operation when: only the display name, description, autoSync, mirroringMode, or storage connection need to change.

### Fabric 445 — Refresh_RefreshCatalogMetadata

This sibling triggers a metadata refresh action for the item rather than editing its metadata.

Choose Fabric 445 when: the goal is to refresh the item's schema and table metadata from the Databricks source now, without changing any property values.
Choose this operation when: the goal is to change a property value such as autoSync, mirroringMode, displayName, or description, not to trigger a refresh.
