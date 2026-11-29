---
plane: Fabric
spotultra_id: "437"
operation_id: Items_GetMapDefinition
capability: maps/map/get-definition
method: POST
path: /v1/workspaces/{workspaceId}/maps/{mapId}/getDefinition
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 437 — Items_GetMapDefinition

## Commonly confused with

### Fabric 432 — Items_ListMaps

This sibling lists Maps across a workspace rather than retrieving one Map's definition.

Choose Fabric 432 when: the goal is to find which Maps exist, perhaps to identify which one's definition to retrieve.
Choose this operation when: a specific Map's ID is known and its full geospatial definition is needed.

### Fabric 433 — Items_CreateMap

This sibling creates a Map rather than reading an existing one's definition.

Choose Fabric 433 when: the Map doesn't exist yet and needs to be created, optionally with a definition supplied at creation.
Choose this operation when: the Map already exists and its current definition needs to be read.

### Fabric 434 — Items_DeleteMap

This sibling removes a Map rather than reading it.

Choose Fabric 434 when: the Map should be permanently or soft-deleted.
Choose this operation when: the Map's definition needs to be inspected, not removed.

### Fabric 435 — Items_GetMap

This sibling retrieves the Map's basic properties/metadata (display name, description, folder, sensitivity label) rather than its full definition payload.

Choose Fabric 435 when: only the Map's name, description, or folder is needed.
Choose this operation when: the Map's actual base map, data sources, and layer configuration is needed.

### Fabric 436 — Items_UpdateMap

This sibling writes changes to the Map's basic metadata (display name, description) rather than reading its definition.

Choose Fabric 436 when: the Map's display name or description needs to change.
Choose this operation when: the goal is to read the Map's geospatial definition, with no metadata change intended.

### Fabric 438 — Items_UpdateMapDefinition

This sibling writes a new definition to the Map rather than reading the current one.

Choose Fabric 438 when: the Map's layers, data sources, or styling need to be replaced with new content.
Choose this operation when: the current definition needs to be read, not changed.
