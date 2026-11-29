---
plane: Fabric
spotultra_id: "436"
operation_id: Items_UpdateMap
capability: maps/map/update
method: PATCH
path: /v1/workspaces/{workspaceId}/maps/{mapId}
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 436 — Items_UpdateMap

## Commonly confused with

### Fabric 432 — Items_ListMaps

This sibling lists Maps in a workspace rather than updating one.

Choose Fabric 432 when: the goal is to see which Maps exist, perhaps to find the one to rename.
Choose this operation when: a specific Map's display name or description needs to change.

### Fabric 433 — Items_CreateMap

This sibling creates a NEW Map rather than modifying an EXISTING one.

Choose Fabric 433 when: no Map exists yet and one needs to be created.
Choose this operation when: an existing Map's basic metadata needs to change.

### Fabric 434 — Items_DeleteMap

This sibling removes a Map rather than modifying it.

Choose Fabric 434 when: the Map should no longer exist in the workspace.
Choose this operation when: the Map should keep existing, just with different metadata.

### Fabric 435 — Items_GetMap

This sibling reads a Map's properties rather than changing them.

Choose Fabric 435 when: the goal is only to view the Map's current display name and description.
Choose this operation when: the display name or description needs to actually change.

### Fabric 437 — Items_GetMapDefinition

This sibling retrieves the Map's full geospatial definition payload — its base map, data sources, and layer configuration — rather than updating the Map's basic metadata. This operation's request body accepts only `displayName` and `description`; it has no field for the Map's definition.

Choose Fabric 437 when: the Map's actual layer content needs to be read.
Choose this operation when: only the Map's display name or description needs to change.

### Fabric 438 — Items_UpdateMapDefinition

This sibling replaces the Map's full geospatial definition payload — its layers and data sources — rather than the basic metadata this operation covers.

Choose Fabric 438 when: the Map's layers, data sources, or styling need to be changed.
Choose this operation when: only the Map's display name or description needs to change, with its layer content untouched.
