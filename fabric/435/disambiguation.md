---
plane: Fabric
spotultra_id: "435"
operation_id: Items_GetMap
capability: maps/map/get
method: GET
path: /v1/workspaces/{workspaceId}/maps/{mapId}
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 435 — Items_GetMap

## Commonly confused with

### Fabric 432 — Items_ListMaps

This sibling lists ALL Maps in a workspace rather than retrieving ONE.

Choose Fabric 432 when: the Map's ID isn't known yet, or every Map in the workspace needs to be seen.
Choose this operation when: a specific Map's ID is already known and only that Map's properties are needed.

### Fabric 433 — Items_CreateMap

This sibling creates a Map rather than retrieving one.

Choose Fabric 433 when: no Map exists yet and one needs to be created.
Choose this operation when: an existing Map's properties need to be read.

### Fabric 434 — Items_DeleteMap

This sibling removes a Map rather than reading it.

Choose Fabric 434 when: the Map should be permanently or soft-deleted.
Choose this operation when: the Map's current properties need to be inspected, with nothing removed.

### Fabric 436 — Items_UpdateMap

This sibling modifies a Map's display name or description rather than only reading it.

Choose Fabric 436 when: the Map's display name or description needs to change.
Choose this operation when: only the current properties need to be viewed, with no change intended.

### Fabric 437 — Items_GetMapDefinition

This sibling retrieves the Map's DEFINITION payload specifically — its base map, data sources, and layer configuration — a different, more detailed resource than this operation's basic properties.

Choose Fabric 437 when: the Map's actual geospatial layer content needs to be inspected.
Choose this operation when: only the Map's basic metadata (name, description, folder, sensitivity label) is needed.

### Fabric 438 — Items_UpdateMapDefinition

This sibling writes changes to the Map's definition rather than reading basic properties.

Choose Fabric 438 when: the Map's layers or data sources need to be replaced.
Choose this operation when: the goal is only to view the Map's current basic properties.
