---
plane: Fabric
spotultra_id: "438"
operation_id: Items_UpdateMapDefinition
capability: maps/map/update-definition
method: POST
path: /v1/workspaces/{workspaceId}/maps/{mapId}/updateDefinition
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 438 — Items_UpdateMapDefinition

## Commonly confused with

### Fabric 432 — Items_ListMaps

This sibling lists Maps in a workspace rather than updating one's definition.

Choose Fabric 432 when: the goal is to see which Maps exist, perhaps to identify the one whose definition needs updating.
Choose this operation when: a specific Map's ID is known and its layer/data-source configuration needs to be replaced.

### Fabric 433 — Items_CreateMap

This sibling creates a Map rather than updating an existing one's definition.

Choose Fabric 433 when: no Map exists yet, whether or not a definition is supplied at creation.
Choose this operation when: an existing Map's definition needs to be overwritten.

### Fabric 434 — Items_DeleteMap

This sibling removes a Map rather than updating its definition.

Choose Fabric 434 when: the Map should no longer exist at all.
Choose this operation when: the Map should stay, but with a replaced definition.

### Fabric 435 — Items_GetMap

This sibling retrieves the Map's basic properties rather than replacing the definition.

Choose Fabric 435 when: only the Map's display name, description, or folder needs to be viewed.
Choose this operation when: the Map's layers and data sources need to be replaced.

### Fabric 436 — Items_UpdateMap

This sibling writes changes to the Map's basic metadata (display name, description) rather than its full definition.

Choose Fabric 436 when: only the Map's display name or description needs to change.
Choose this operation when: the Map's base map, data sources, or layer configuration needs to be replaced.

### Fabric 437 — Items_GetMapDefinition

This sibling reads the current definition without changing it.

Choose Fabric 437 when: the goal is to inspect or export the Map's current definition, with no change intended.
Choose this operation when: the Map's definition needs to be replaced with new content.
