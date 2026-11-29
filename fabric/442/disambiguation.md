---
plane: Fabric
spotultra_id: "442"
operation_id: Items_GetMirroredAzureDatabricksCatalog
capability: mirroring/mirrored-azure-databricks-catalog/get
method: GET
path: /v1/workspaces/{workspaceId}/mirroredAzureDatabricksCatalogs/{mirroredAzureDatabricksCatalogId}
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 442 — Items_GetMirroredAzureDatabricksCatalog

## Commonly confused with

### Fabric 439 — Items_ListMirroredAzureDatabricksCatalogs

This sibling returns every mirrored Azure Databricks catalog in a workspace rather than one specific item.

Choose Fabric 439 when: the item's ID isn't known yet, or the goal is to see all mirrored Azure Databricks catalogs in the workspace at once.
Choose this operation when: the item's ID is already known and only that item's properties are needed.

### Fabric 440 — Items_CreateMirroredAzureDatabricksCatalog

This sibling creates a brand-new mirrored Azure Databricks catalog rather than reading an existing one.

Choose Fabric 440 when: the goal is to bring a new mirrored Azure Databricks catalog into existence.
Choose this operation when: an existing mirrored Azure Databricks catalog's current properties need to be read.

### Fabric 441 — Items_DeleteMirroredAzureDatabricksCatalog

This sibling removes an existing mirrored Azure Databricks catalog rather than reading it.

Choose Fabric 441 when: the goal is to remove the mirrored Azure Databricks catalog entirely.
Choose this operation when: the goal is to inspect a mirrored Azure Databricks catalog's current properties.

### Fabric 443 — Items_UpdateMirroredAzureDatabricksCatalog

This sibling changes a mirrored Azure Databricks catalog's display name, description, or updatable properties rather than only reading them.

Choose Fabric 443 when: a specific mirrored Azure Databricks catalog's metadata needs to change.
Choose this operation when: the goal is only to read the current properties without changing anything.

### Fabric 444 — Items_GetMirroredAzureDatabricksCatalogDefinition

This sibling retrieves the item's full definition payload, a different and larger resource than the basic properties this operation returns.

Choose Fabric 444 when: the item's full definition content needs to be read.
Choose this operation when: only the basic properties (catalog name, mirror status, sync details, SQL endpoint) are needed, not the definition content.

### Fabric 446 — Items_UpdateMirroredAzureDatabricksCatalogDefinition

This sibling writes a new definition payload for the item rather than reading its basic properties.

Choose Fabric 446 when: the item's definition content needs to be overwritten.
Choose this operation when: the goal is only to read a mirrored Azure Databricks catalog's current basic properties.

### Fabric 445 — Refresh_RefreshCatalogMetadata

This sibling triggers a metadata refresh action on the item rather than reading its current properties.

Choose Fabric 445 when: the item's schema and table metadata needs to be refreshed from the Databricks source now.
Choose this operation when: the goal is only to read the item's current basic properties, not trigger a refresh.
