---
plane: Fabric
spotultra_id: "447"
operation_id: Items_ListMirroredCatalogs
capability: mirroring/mirrored-catalog/list
method: GET
path: /v1/workspaces/{workspaceId}/mirroredCatalogs
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 447 — Items_ListMirroredCatalogs

## Commonly confused with

### Fabric 448 — Items_CreateMirroredCatalog

This sibling creates a new Mirrored Catalog item in a workspace rather than enumerating the ones that already exist.

Choose Fabric 448 when: the goal is to bring a new Mirrored Catalog into existence, supplying a display name and a definition that points at an Iceberg REST Catalog connection.
Choose this operation when: the goal is to see the Mirrored Catalog items that already exist in a workspace.

### Fabric 449 — Items_DeleteMirroredCatalog

This sibling permanently removes one specific Mirrored Catalog item from a workspace rather than listing them.

Choose Fabric 449 when: a particular Mirrored Catalog item, already identified by ID, needs to be removed from the workspace.
Choose this operation when: the goal is to see which Mirrored Catalog items exist, not to remove any of them.

### Fabric 450 — Items_GetMirroredCatalog

This sibling retrieves the properties of ONE specific Mirrored Catalog, identified by its ID, rather than ALL of them.

Choose Fabric 450 when: the Mirrored Catalog's ID is already known and only that single item's properties are needed.
Choose this operation when: the ID isn't known yet, or the full set of Mirrored Catalog items in the workspace is what's needed.

### Fabric 451 — Items_UpdateMirroredCatalog

This sibling changes the display name or description of one existing Mirrored Catalog rather than listing items.

Choose Fabric 451 when: an existing Mirrored Catalog's display name or description needs to change.
Choose this operation when: the goal is to see what items exist, not to change any of them.

### Fabric 452 — Items_GetMirroredCatalogDefinition

This sibling retrieves the full definition payload (source connection details, scope, mounted tables) of one specific Mirrored Catalog rather than the basic item listing.

Choose Fabric 452 when: the detailed mirroring definition of a single, already-identified Mirrored Catalog is needed.
Choose this operation when: only the basic item properties across the workspace's Mirrored Catalogs are needed, not any one item's full definition.

### Fabric 456 — Items_UpdateMirroredCatalogDefinition

This sibling replaces the full definition of one existing Mirrored Catalog rather than listing items.

Choose Fabric 456 when: the mirroring definition of an already-identified Mirrored Catalog needs to be overwritten.
Choose this operation when: the goal is discovery of what Mirrored Catalog items exist, not modifying any of them.

### Fabric 454 — Refresh_Refresh_Catalog_Metadata_(beta)

This sibling triggers a metadata refresh for one specific, already-identified Mirrored Catalog item rather than listing the items in a workspace.

Choose Fabric 454 when: a particular Mirrored Catalog's namespace and table metadata needs to be re-synchronized from its source Iceberg REST Catalog right now.
Choose this operation when: the goal is to discover which Mirrored Catalog items exist, not to refresh any one of them.

### Fabric 453 — Monitoring_Mirroring_Status_(beta)

This sibling reads the overall mirroring status of one specific, already-identified Mirrored Catalog item rather than listing all items in a workspace.

Choose Fabric 453 when: the current running/stopped/failed mirroring state of one known Mirrored Catalog is needed.
Choose this operation when: the goal is to enumerate the Mirrored Catalog items in a workspace, not to check any one item's mirroring health.

### Fabric 455 — Monitoring_Tables_Mirroring_Status_(beta)

This sibling reads the per-table mirroring status of one specific, already-identified Mirrored Catalog item rather than listing all items in a workspace.

Choose Fabric 455 when: the sync status of individual tables within one known Mirrored Catalog is needed.
Choose this operation when: the goal is to see which Mirrored Catalog items exist in the workspace, not the per-table status inside any one of them.
