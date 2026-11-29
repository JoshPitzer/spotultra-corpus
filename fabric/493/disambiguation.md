---
plane: Fabric
spotultra_id: "493"
operation_id: Items_UpdateMountedDataFactory
capability: data-factory/mounted-data-factory/update
method: PATCH
path: /v1/workspaces/{workspaceId}/mountedDataFactories/{mountedDataFactoryId}
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 493 — Items_UpdateMountedDataFactory

## Commonly confused with

### Fabric 489 — Items_ListMountedDataFactories

Sibling 489 reads back all mounted data factories in a workspace (GET), rather than changing one.

Choose Fabric 489 when: you want to see the mounted data factories in a workspace, not change one.
Choose this operation when: a specific mounted data factory's display name or description needs to change.

### Fabric 490 — Items_CreateMountedDataFactory

Sibling 490 creates a brand new mounted data factory (POST), rather than modifying an existing one.

Choose Fabric 490 when: no mounted data factory exists yet for this Azure Data Factory and one must be created.
Choose this operation when: an existing mounted data factory's display name or description needs to change.

### Fabric 491 — Items_DeleteMountedDataFactory

Sibling 491 removes a mounted data factory by its item ID (DELETE), rather than updating its properties.

Choose Fabric 491 when: the mounted data factory should be removed from the workspace entirely.
Choose this operation when: a mounted data factory should stay in the workspace but have its display name or description changed.

### Fabric 492 — Items_GetMountedDataFactory

Sibling 492 only reads a mounted data factory's current properties (GET), without changing them.

Choose Fabric 492 when: you only need to read the current properties, not change them.
Choose this operation when: a mounted data factory's display name or description needs to change.

### Fabric 494 — Items_GetMountedDataFactoryDefinition

Sibling 494 retrieves the full public definition payload — the underlying Azure Data Factory resource reference — of a mounted data factory (POST getDefinition), rather than updating its display name or description.

Choose Fabric 494 when: the underlying data factory resource reference and definition contents are needed.
Choose this operation when: only the display name or description needs to change.

### Fabric 495 — Items_UpdateMountedDataFactoryDefinition

Sibling 495 overwrites the full definition payload — the underlying Azure Data Factory resource reference — of a mounted data factory (POST updateDefinition), rather than its display name or description.

Choose Fabric 495 when: the underlying data factory resource reference of a mounted data factory needs to be replaced.
Choose this operation when: only the display name or description of a mounted data factory needs to change.
