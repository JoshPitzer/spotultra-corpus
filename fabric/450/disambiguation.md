---
plane: Fabric
spotultra_id: "450"
operation_id: Items_GetMirroredCatalog
capability: mirroring/mirrored-catalog/get
method: GET
path: /v1/workspaces/{workspaceId}/mirroredCatalogs/{mirroredCatalogId}
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 450 — Items_GetMirroredCatalog

## Commonly confused with

### Fabric 447 — Items_ListMirroredCatalogs

This sibling returns ALL Mirrored Catalog items in a workspace rather than retrieving ONE by ID.

Choose Fabric 447 when: the full set of Mirrored Catalog items in a workspace is needed, or the specific item's ID isn't known yet.
Choose this operation when: the Mirrored Catalog's ID is already known and only that one item's properties are needed.

### Fabric 448 — Items_CreateMirroredCatalog

This sibling brings a new Mirrored Catalog item into existence rather than reading an existing one.

Choose Fabric 448 when: no Mirrored Catalog exists yet at the target and one needs to be created.
Choose this operation when: the item already exists and its current properties need to be read.

### Fabric 449 — Items_DeleteMirroredCatalog

This sibling permanently removes an existing Mirrored Catalog item rather than reading its properties.

Choose Fabric 449 when: the item should be permanently removed.
Choose this operation when: the item's current properties need to be inspected, with the item left in place.

### Fabric 451 — Items_UpdateMirroredCatalog

This sibling writes changes to an existing Mirrored Catalog's display name or description rather than reading them.

Choose Fabric 451 when: the item's display name or description needs to change.
Choose this operation when: only reading the item's current properties is needed, with nothing changed.

### Fabric 452 — Items_GetMirroredCatalogDefinition

This sibling retrieves the DEFINITION payload (source connection type, scope, and mounted tables) of an item, a different resource from this operation's basic properties.

Choose Fabric 452 when: the detailed mirroring definition — including the mounted-tables list — is needed.
Choose this operation when: only the item's basic properties (name, description, scope summary, SQL endpoint status) are needed, not the full definition.

### Fabric 456 — Items_UpdateMirroredCatalogDefinition

This sibling writes the definition of an existing Mirrored Catalog rather than reading its basic properties.

Choose Fabric 456 when: the item's mirroring definition needs to be replaced.
Choose this operation when: only reading the item's current basic properties is needed.

### Fabric 454 — Refresh_Refresh_Catalog_Metadata_(beta)

This sibling triggers a refresh action on an existing Mirrored Catalog rather than reading its basic properties.

Choose Fabric 454 when: the item's namespace and table metadata needs to be actively re-synced from its source.
Choose this operation when: only reading the item's stored properties is needed, without triggering any refresh.

### Fabric 453 — Monitoring_Mirroring_Status_(beta)

This sibling reads the MIRRORING STATUS of an item — a different resource from this operation's basic properties.

Choose Fabric 453 when: the current running/stopped/failed mirroring state and last sync time of the item are needed.
Choose this operation when: only the item's basic properties (name, description, connection, SQL endpoint status) are needed, not its live mirroring state.

### Fabric 455 — Monitoring_Tables_Mirroring_Status_(beta)

This sibling reads per-table mirroring status — a different resource from this operation's basic properties.

Choose Fabric 455 when: the sync status of individual tables within the item is needed.
Choose this operation when: only the item's basic properties are needed, not per-table sync detail.
