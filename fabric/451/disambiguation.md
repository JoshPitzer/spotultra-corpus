---
plane: Fabric
spotultra_id: "451"
operation_id: Items_UpdateMirroredCatalog
capability: mirroring/mirrored-catalog/update
method: PATCH
path: /v1/workspaces/{workspaceId}/mirroredCatalogs/{mirroredCatalogId}
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 451 — Items_UpdateMirroredCatalog

## Commonly confused with

### Fabric 447 — Items_ListMirroredCatalogs

This sibling enumerates the Mirrored Catalog items in a workspace rather than changing one.

Choose Fabric 447 when: the goal is to see what Mirrored Catalog items exist in a workspace.
Choose this operation when: a specific, already-identified item's display name or description needs to change.

### Fabric 448 — Items_CreateMirroredCatalog

This sibling creates a brand-new Mirrored Catalog item rather than modifying an existing one.

Choose Fabric 448 when: the Mirrored Catalog doesn't exist yet.
Choose this operation when: the item already exists and only its display name or description needs to change.

### Fabric 449 — Items_DeleteMirroredCatalog

This sibling removes a Mirrored Catalog item entirely rather than modifying its metadata in place.

Choose Fabric 449 when: the item should no longer exist.
Choose this operation when: the item should keep existing, with only its display name or description changed.

### Fabric 450 — Items_GetMirroredCatalog

This sibling reads a Mirrored Catalog's properties without changing them.

Choose Fabric 450 when: only the current properties need to be inspected.
Choose this operation when: the display name or description needs to be changed.

### Fabric 452 — Items_GetMirroredCatalogDefinition

This sibling retrieves the definition payload (source connection, scope, mounted tables) rather than updating basic metadata; this update operation covers only `displayName` and `description`, never the mirroring definition itself.

Choose Fabric 452 when: the mirroring definition — source connection type, scope, mounted tables — needs to be read.
Choose this operation when: only the display name or description needs to change.

### Fabric 456 — Items_UpdateMirroredCatalogDefinition

This sibling replaces the mirroring definition (source connection, scope, mounted tables) rather than the basic display name and description this operation covers.

Choose Fabric 456 when: what the catalog mirrors needs to change — different scope, different mounted tables.
Choose this operation when: only the display name or description needs to change, with the mirroring definition untouched.

### Fabric 454 — Refresh_Refresh_Catalog_Metadata_(beta)

This sibling triggers a metadata refresh action against the source rather than editing the item's own display name or description.

Choose Fabric 454 when: the item's namespace and table metadata needs to be re-synced from its source.
Choose this operation when: only the item's display name or description needs to change.

### Fabric 453 — Monitoring_Mirroring_Status_(beta)

This sibling reads the item's mirroring status rather than changing its metadata.

Choose Fabric 453 when: the current mirroring health of the item needs to be checked.
Choose this operation when: the display name or description needs to change.

### Fabric 455 — Monitoring_Tables_Mirroring_Status_(beta)

This sibling reads per-table mirroring status rather than changing the item's metadata.

Choose Fabric 455 when: the sync status of individual tables within the item needs to be checked.
Choose this operation when: the display name or description needs to change.
