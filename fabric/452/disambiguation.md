---
plane: Fabric
spotultra_id: "452"
operation_id: Items_GetMirroredCatalogDefinition
capability: mirroring/mirrored-catalog/get-definition
method: POST
path: /v1/workspaces/{workspaceId}/mirroredCatalogs/{mirroredCatalogId}/getDefinition
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 452 — Items_GetMirroredCatalogDefinition

## Commonly confused with

### Fabric 447 — Items_ListMirroredCatalogs

This sibling enumerates Mirrored Catalog items in a workspace rather than retrieving one item's definition.

Choose Fabric 447 when: the goal is to see what Mirrored Catalog items exist in a workspace.
Choose this operation when: a specific item's ID is known and its full mirroring definition is needed.

### Fabric 448 — Items_CreateMirroredCatalog

This sibling creates a new item, supplying an initial definition, rather than reading an existing item's current definition.

Choose Fabric 448 when: the Mirrored Catalog doesn't exist yet and needs to be created with a definition.
Choose this operation when: the item already exists and its current definition needs to be read.

### Fabric 449 — Items_DeleteMirroredCatalog

This sibling removes an item entirely rather than reading its definition.

Choose Fabric 449 when: the item should be permanently removed.
Choose this operation when: the item should stay in place while its definition is read.

### Fabric 450 — Items_GetMirroredCatalog

This sibling retrieves an item's basic properties/metadata (display name, description, connection ID, scope summary) rather than the full definition payload.

Choose Fabric 450 when: only the item's basic properties are needed, such as display name or SQL endpoint status.
Choose this operation when: the full mirroring definition — including the complete mounted-tables list — is needed.

### Fabric 451 — Items_UpdateMirroredCatalog

This sibling writes changes to basic metadata (display name, description) rather than reading the mirroring definition.

Choose Fabric 451 when: the item's display name or description needs to change.
Choose this operation when: the current mirroring definition needs to be read, not the basic metadata changed.

### Fabric 456 — Items_UpdateMirroredCatalogDefinition

This sibling writes a NEW definition to an item rather than reading the CURRENT one.

Choose Fabric 456 when: the item's mirroring definition needs to be replaced with a new one.
Choose this operation when: the goal is to read the definition currently in effect, not change it.

### Fabric 454 — Refresh_Refresh_Catalog_Metadata_(beta)

This sibling triggers a refresh action against the source rather than reading the item's static definition.

Choose Fabric 454 when: the item's namespace and table metadata needs to be actively re-synced from its source.
Choose this operation when: the goal is to read the definition as currently configured, not to trigger any sync.

### Fabric 453 — Monitoring_Mirroring_Status_(beta)

This sibling reads the item's runtime mirroring STATUS rather than its static DEFINITION.

Choose Fabric 453 when: the current running/stopped/failed mirroring state is needed.
Choose this operation when: the configured definition — source, scope, mounted tables — is needed, not the runtime status.

### Fabric 455 — Monitoring_Tables_Mirroring_Status_(beta)

This sibling reads per-table runtime STATUS rather than the static DEFINITION.

Choose Fabric 455 when: the sync status of individual tables is needed.
Choose this operation when: the configured mounted-tables list is needed, not their live sync status.
