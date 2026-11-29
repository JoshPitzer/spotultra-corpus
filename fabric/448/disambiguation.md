---
plane: Fabric
spotultra_id: "448"
operation_id: Items_CreateMirroredCatalog
capability: mirroring/mirrored-catalog/create
method: POST
path: /v1/workspaces/{workspaceId}/mirroredCatalogs
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 448 — Items_CreateMirroredCatalog

## Commonly confused with

### Fabric 447 — Items_ListMirroredCatalogs

This sibling enumerates the Mirrored Catalog items that already exist in a workspace rather than creating a new one.

Choose Fabric 447 when: the goal is to see what Mirrored Catalog items already exist in a workspace.
Choose this operation when: the goal is to bring a brand-new Mirrored Catalog into existence.

### Fabric 449 — Items_DeleteMirroredCatalog

This sibling permanently removes an existing Mirrored Catalog item — the inverse of creating one.

Choose Fabric 449 when: an existing Mirrored Catalog item needs to be removed from the workspace.
Choose this operation when: a new Mirrored Catalog item needs to be added to the workspace.

### Fabric 450 — Items_GetMirroredCatalog

This sibling retrieves the properties of an existing Mirrored Catalog rather than creating a new one.

Choose Fabric 450 when: an already-created Mirrored Catalog's current properties need to be read.
Choose this operation when: the Mirrored Catalog doesn't exist yet and needs to be created.

### Fabric 451 — Items_UpdateMirroredCatalog

This sibling changes the display name or description of an existing Mirrored Catalog rather than creating one.

Choose Fabric 451 when: an already-created Mirrored Catalog's display name or description needs to change.
Choose this operation when: the Mirrored Catalog doesn't exist yet.

### Fabric 452 — Items_GetMirroredCatalogDefinition

This sibling retrieves the current definition of an existing Mirrored Catalog rather than supplying a definition to create a new item.

Choose Fabric 452 when: the mirroring definition of an already-created Mirrored Catalog needs to be read back.
Choose this operation when: no Mirrored Catalog exists yet and one needs to be created with an initial definition.

### Fabric 456 — Items_UpdateMirroredCatalogDefinition

This sibling replaces the definition of an existing Mirrored Catalog rather than creating a new item with an initial definition.

Choose Fabric 456 when: the mirroring definition of an already-created Mirrored Catalog needs to change (for example, adding or removing mounted tables).
Choose this operation when: the Mirrored Catalog does not exist yet.

### Fabric 454 — Refresh_Refresh_Catalog_Metadata_(beta)

This sibling triggers a metadata refresh on an existing Mirrored Catalog — a lifecycle action on an already-provisioned item, not creation of a new one.

Choose Fabric 454 when: an already-created Mirrored Catalog's namespace and table metadata needs re-syncing from its source.
Choose this operation when: the Mirrored Catalog does not exist yet and needs to be provisioned.

### Fabric 453 — Monitoring_Mirroring_Status_(beta)

This sibling reads the overall mirroring status of an existing Mirrored Catalog rather than creating one.

Choose Fabric 453 when: the running/stopped/failed mirroring state of an already-created Mirrored Catalog needs checking.
Choose this operation when: the item doesn't exist yet and needs to be created first.

### Fabric 455 — Monitoring_Tables_Mirroring_Status_(beta)

This sibling reads the per-table mirroring status of an existing Mirrored Catalog rather than creating one.

Choose Fabric 455 when: the sync status of individual tables in an already-created Mirrored Catalog needs checking.
Choose this operation when: the item doesn't exist yet and needs to be created first.
