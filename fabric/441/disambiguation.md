---
plane: Fabric
spotultra_id: "441"
operation_id: Items_DeleteMirroredAzureDatabricksCatalog
capability: mirroring/mirrored-azure-databricks-catalog/delete
method: DELETE
path: /v1/workspaces/{workspaceId}/mirroredAzureDatabricksCatalogs/{mirroredAzureDatabricksCatalogId}
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 441 — Items_DeleteMirroredAzureDatabricksCatalog

## Commonly confused with

### Fabric 439 — Items_ListMirroredAzureDatabricksCatalogs

This sibling lists the mirrored Azure Databricks catalogs in a workspace rather than removing one.

Choose Fabric 439 when: the goal is to see which mirrored Azure Databricks catalogs exist, for example to find the ID of the one to delete.
Choose this operation when: a specific, already-identified mirrored Azure Databricks catalog needs to be removed from a workspace.

### Fabric 440 — Items_CreateMirroredAzureDatabricksCatalog

This sibling brings a new mirrored Azure Databricks catalog into existence — the inverse of removing one.

Choose Fabric 440 when: the goal is to create a new mirrored Azure Databricks catalog in a workspace.
Choose this operation when: an existing mirrored Azure Databricks catalog needs to be removed.

### Fabric 442 — Items_GetMirroredAzureDatabricksCatalog

This sibling reads the properties of a specific mirrored Azure Databricks catalog without removing it.

Choose Fabric 442 when: the goal is to inspect a mirrored Azure Databricks catalog's current properties.
Choose this operation when: the goal is to remove the mirrored Azure Databricks catalog entirely.

### Fabric 443 — Items_UpdateMirroredAzureDatabricksCatalog

This sibling modifies a mirrored Azure Databricks catalog's metadata in place rather than removing the item.

Choose Fabric 443 when: a mirrored Azure Databricks catalog needs its display name, description, or properties changed but should keep existing.
Choose this operation when: the mirrored Azure Databricks catalog should no longer exist at all.

### Fabric 444 — Items_GetMirroredAzureDatabricksCatalogDefinition

This sibling reads a mirrored Azure Databricks catalog's definition payload rather than removing the item.

Choose Fabric 444 when: the goal is to inspect a mirrored Azure Databricks catalog's definition content.
Choose this operation when: the goal is to remove the mirrored Azure Databricks catalog entirely.

### Fabric 446 — Items_UpdateMirroredAzureDatabricksCatalogDefinition

This sibling replaces a mirrored Azure Databricks catalog's definition payload rather than removing the item.

Choose Fabric 446 when: a mirrored Azure Databricks catalog's definition needs to be overwritten but the item should keep existing.
Choose this operation when: the mirrored Azure Databricks catalog should no longer exist at all.

### Fabric 445 — Refresh_RefreshCatalogMetadata

This sibling triggers a metadata refresh for a mirrored Azure Databricks catalog rather than removing the item.

Choose Fabric 445 when: a mirrored Azure Databricks catalog's schema and table metadata needs refreshing from the Databricks source.
Choose this operation when: the mirrored Azure Databricks catalog itself should be deleted, not just have its metadata refreshed.
