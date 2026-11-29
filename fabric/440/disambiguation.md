---
plane: Fabric
spotultra_id: "440"
operation_id: Items_CreateMirroredAzureDatabricksCatalog
capability: mirroring/mirrored-azure-databricks-catalog/create
method: POST
path: /v1/workspaces/{workspaceId}/mirroredAzureDatabricksCatalogs
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 440 — Items_CreateMirroredAzureDatabricksCatalog

## Commonly confused with

### Fabric 439 — Items_ListMirroredAzureDatabricksCatalogs

This sibling lists the mirrored Azure Databricks catalogs that already exist in a workspace rather than creating a new one.

Choose Fabric 439 when: the goal is to see the mirrored Azure Databricks catalogs that already exist in a workspace.
Choose this operation when: the goal is to bring a new mirrored Azure Databricks catalog into existence in a workspace.

### Fabric 441 — Items_DeleteMirroredAzureDatabricksCatalog

This sibling permanently or soft-deletes an existing, already-identified mirrored Azure Databricks catalog — the inverse of bringing one into existence.

Choose Fabric 441 when: an existing mirrored Azure Databricks catalog needs to be removed from a workspace.
Choose this operation when: the goal is to bring a new mirrored Azure Databricks catalog into existence.

### Fabric 442 — Items_GetMirroredAzureDatabricksCatalog

This sibling retrieves the properties of one existing, already-identified mirrored Azure Databricks catalog rather than creating a new one.

Choose Fabric 442 when: an existing mirrored Azure Databricks catalog's current properties need to be read.
Choose this operation when: the goal is to create a mirrored Azure Databricks catalog that doesn't yet exist.

### Fabric 443 — Items_UpdateMirroredAzureDatabricksCatalog

This sibling changes the display name, description, or updatable properties of an existing, already-identified mirrored Azure Databricks catalog rather than creating a new item.

Choose Fabric 443 when: an existing mirrored Azure Databricks catalog's metadata needs to change.
Choose this operation when: the goal is to bring a brand-new mirrored Azure Databricks catalog into existence.

### Fabric 444 — Items_GetMirroredAzureDatabricksCatalogDefinition

This sibling retrieves the current full definition payload of an existing, already-identified mirrored Azure Databricks catalog rather than creating a new item.

Choose Fabric 444 when: an existing mirrored Azure Databricks catalog's definition content needs to be read.
Choose this operation when: the goal is to create a new mirrored Azure Databricks catalog, optionally supplying a definition as part of that creation.

### Fabric 446 — Items_UpdateMirroredAzureDatabricksCatalogDefinition

This sibling replaces the full definition payload of an existing, already-identified mirrored Azure Databricks catalog rather than creating a new item.

Choose Fabric 446 when: an existing mirrored Azure Databricks catalog's definition needs to be overwritten.
Choose this operation when: the goal is to bring a new mirrored Azure Databricks catalog into existence, whether via a creation payload or an initial definition.

### Fabric 445 — Refresh_RefreshCatalogMetadata

This sibling triggers a metadata refresh action on an existing, already-identified mirrored Azure Databricks catalog rather than creating a new item.

Choose Fabric 445 when: an existing mirrored Azure Databricks catalog's schema and table metadata needs to be refreshed from the Databricks source now.
Choose this operation when: the goal is to create a new mirrored Azure Databricks catalog, not refresh metadata on one that already exists.
