---
plane: Fabric
spotultra_id: "449"
operation_id: Items_DeleteMirroredCatalog
capability: mirroring/mirrored-catalog/delete
method: DELETE
path: /v1/workspaces/{workspaceId}/mirroredCatalogs/{mirroredCatalogId}
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 449 — Items_DeleteMirroredCatalog

## Commonly confused with

### Fabric 447 — Items_ListMirroredCatalogs

This sibling enumerates the Mirrored Catalog items in a workspace rather than removing any of them.

Choose Fabric 447 when: the goal is to see which Mirrored Catalog items exist in a workspace.
Choose this operation when: a specific, already-identified Mirrored Catalog item needs to be removed.

### Fabric 448 — Items_CreateMirroredCatalog

This sibling brings a new Mirrored Catalog item into existence — the inverse of deleting one.

Choose Fabric 448 when: a new Mirrored Catalog needs to be provisioned in the workspace.
Choose this operation when: an existing Mirrored Catalog item needs to be removed.

### Fabric 450 — Items_GetMirroredCatalog

This sibling reads a Mirrored Catalog's properties without removing it.

Choose Fabric 450 when: the current properties of an existing Mirrored Catalog need to be inspected, with the item left in place.
Choose this operation when: the item itself needs to be permanently removed.

### Fabric 451 — Items_UpdateMirroredCatalog

This sibling modifies a Mirrored Catalog's display name or description in place rather than removing the item.

Choose Fabric 451 when: an existing Mirrored Catalog's metadata needs to change but the item should continue to exist.
Choose this operation when: the item should no longer exist at all.

### Fabric 452 — Items_GetMirroredCatalogDefinition

This sibling reads a Mirrored Catalog's definition without deleting it.

Choose Fabric 452 when: the mirroring definition of an existing item needs to be inspected.
Choose this operation when: the item needs to be permanently removed, definition included.

### Fabric 456 — Items_UpdateMirroredCatalogDefinition

This sibling replaces a Mirrored Catalog's definition in place rather than deleting the item.

Choose Fabric 456 when: an existing Mirrored Catalog's mirroring definition needs to change but the item should keep existing.
Choose this operation when: the item should be removed entirely.

### Fabric 454 — Refresh_Refresh_Catalog_Metadata_(beta)

This sibling refreshes an existing Mirrored Catalog's metadata from its source rather than deleting the item.

Choose Fabric 454 when: an existing Mirrored Catalog's namespace and table metadata needs re-syncing.
Choose this operation when: the item should be removed rather than refreshed.

### Fabric 453 — Monitoring_Mirroring_Status_(beta)

This sibling reads the overall mirroring status of an existing Mirrored Catalog rather than deleting it.

Choose Fabric 453 when: the current mirroring health of an existing item needs to be checked.
Choose this operation when: the item needs to be permanently removed.

### Fabric 455 — Monitoring_Tables_Mirroring_Status_(beta)

This sibling reads the per-table mirroring status of an existing Mirrored Catalog rather than deleting it.

Choose Fabric 455 when: the sync status of individual tables in an existing item needs to be checked.
Choose this operation when: the item needs to be permanently removed.
