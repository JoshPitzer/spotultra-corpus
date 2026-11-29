---
plane: Fabric
spotultra_id: "456"
operation_id: Items_UpdateMirroredCatalogDefinition
capability: mirroring/mirrored-catalog/update-definition
method: POST
path: /v1/workspaces/{workspaceId}/mirroredCatalogs/{mirroredCatalogId}/updateDefinition
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 456 — Items_UpdateMirroredCatalogDefinition

## Commonly confused with

### Fabric 447 — Items_ListMirroredCatalogs

This sibling enumerates Mirrored Catalog items in a workspace rather than replacing one item's definition.

Choose Fabric 447 when: the goal is to see what Mirrored Catalog items exist in a workspace.
Choose this operation when: a specific item's mirroring definition needs to be replaced.

### Fabric 448 — Items_CreateMirroredCatalog

This sibling creates a brand-new item with an initial definition rather than replacing the definition of an item that already exists.

Choose Fabric 448 when: the Mirrored Catalog doesn't exist yet.
Choose this operation when: the item already exists and its definition needs to change.

### Fabric 449 — Items_DeleteMirroredCatalog

This sibling removes an item entirely rather than changing its definition.

Choose Fabric 449 when: the item should be permanently removed.
Choose this operation when: the item should keep existing with a revised definition.

### Fabric 450 — Items_GetMirroredCatalog

This sibling reads an item's basic properties (display name, description, connection summary) rather than writing a new definition.

Choose Fabric 450 when: only the item's basic properties need to be read.
Choose this operation when: the mirroring definition itself — scope, mounted tables — needs to be replaced.

### Fabric 451 — Items_UpdateMirroredCatalog

This sibling writes changes to basic metadata (display name, description) rather than the mirroring definition.

Choose Fabric 451 when: only the item's display name or description needs to change.
Choose this operation when: what the catalog actually mirrors — scope or mounted tables — needs to change.

### Fabric 452 — Items_GetMirroredCatalogDefinition

This sibling reads the CURRENT definition without changing it.

Choose Fabric 452 when: the goal is to inspect the definition currently in effect, for example before drafting a change.
Choose this operation when: the goal is to submit a new definition that replaces the current one.

### Fabric 454 — Refresh_Refresh_Catalog_Metadata_(beta)

This sibling triggers a metadata sync from the source using the EXISTING definition's scope, rather than writing a new definition.

Choose Fabric 454 when: the existing mirrored scope should be re-synced to pick up new or removed tables/namespaces the source already reflects.
Choose this operation when: the definition itself — which tables are mounted, what scope is mirrored — needs to change.

### Fabric 453 — Monitoring_Mirroring_Status_(beta)

This sibling reads the item's runtime mirroring status rather than changing its definition.

Choose Fabric 453 when: the current running/stopped/failed mirroring state needs to be checked.
Choose this operation when: the mirroring definition itself needs to change.

### Fabric 455 — Monitoring_Tables_Mirroring_Status_(beta)

This sibling reads per-table runtime status rather than changing the item's definition.

Choose Fabric 455 when: the sync status of individual mounted tables needs to be checked.
Choose this operation when: which tables are mounted needs to change.
