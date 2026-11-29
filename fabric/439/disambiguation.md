---
plane: Fabric
spotultra_id: "439"
operation_id: Items_ListMirroredAzureDatabricksCatalogs
capability: mirroring/mirrored-azure-databricks-catalog/list
method: GET
path: /v1/workspaces/{workspaceId}/mirroredAzureDatabricksCatalogs
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 439 — Items_ListMirroredAzureDatabricksCatalogs

## Commonly confused with

### Fabric 440 — Items_CreateMirroredAzureDatabricksCatalog

This sibling creates a new Mirrored Azure Databricks Catalog item in the workspace rather than enumerating items that already exist.

Choose Fabric 440 when: the goal is to bring a new mirrored Azure Databricks catalog into existence in a workspace.
Choose this operation when: the goal is to see the mirrored Azure Databricks catalogs that already exist in a workspace.

### Fabric 441 — Items_DeleteMirroredAzureDatabricksCatalog

This sibling permanently or soft-deletes one specific, already-identified mirrored Azure Databricks catalog rather than returning a list of items.

Choose Fabric 441 when: a specific mirrored Azure Databricks catalog needs to be removed from a workspace.
Choose this operation when: the goal is to see which mirrored Azure Databricks catalogs exist, not remove one.

### Fabric 442 — Items_GetMirroredAzureDatabricksCatalog

This sibling retrieves the properties of one specific mirrored Azure Databricks catalog, identified by its item ID, rather than every such item in the workspace.

Choose Fabric 442 when: the item's ID is already known and only that item's properties are needed.
Choose this operation when: the item's ID isn't known yet, or the goal is to see all mirrored Azure Databricks catalogs in the workspace at once.

### Fabric 443 — Items_UpdateMirroredAzureDatabricksCatalog

This sibling changes the display name, description, or updatable properties (such as autoSync or mirroringMode) of one specific, already-identified mirrored Azure Databricks catalog rather than listing items.

Choose Fabric 443 when: a specific mirrored Azure Databricks catalog's metadata needs to change.
Choose this operation when: the goal is to enumerate mirrored Azure Databricks catalogs, not modify one.

### Fabric 444 — Items_GetMirroredAzureDatabricksCatalogDefinition

This sibling retrieves the full public definition payload for one specific, already-identified mirrored Azure Databricks catalog, a larger and more detailed resource than the basic properties returned by a list.

Choose Fabric 444 when: the item's full definition content needs to be read for one already-identified mirrored Azure Databricks catalog.
Choose this operation when: only the basic properties of the mirrored Azure Databricks catalogs in a workspace are needed, not their definition content.

### Fabric 446 — Items_UpdateMirroredAzureDatabricksCatalogDefinition

This sibling replaces the full public definition payload of one specific, already-identified mirrored Azure Databricks catalog rather than listing items.

Choose Fabric 446 when: a specific mirrored Azure Databricks catalog's definition content needs to be overwritten.
Choose this operation when: the goal is to see what mirrored Azure Databricks catalogs exist, not change one's definition.

### Fabric 445 — Refresh_RefreshCatalogMetadata

This sibling triggers a metadata refresh action for one specific, already-identified mirrored Azure Databricks catalog rather than listing items.

Choose Fabric 445 when: a specific mirrored Azure Databricks catalog's schema and table metadata needs to be refreshed from the Databricks source now.
Choose this operation when: the goal is to enumerate the mirrored Azure Databricks catalogs in a workspace, not trigger a refresh on one.
