---
plane: Fabric
spotultra_id: "434"
operation_id: Items_DeleteMap
capability: maps/map/delete
method: DELETE
path: /v1/workspaces/{workspaceId}/maps/{mapId}
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 434 — Items_DeleteMap

## Commonly confused with

### Fabric 432 — Items_ListMaps

This sibling lists Maps in a workspace rather than deleting one.

Choose Fabric 432 when: the goal is to see which Maps exist, perhaps to identify the one to delete.
Choose this operation when: a specific Map's ID is already known and it should be removed.

### Fabric 433 — Items_CreateMap

This sibling creates a Map, the inverse of this delete.

Choose Fabric 433 when: a new Map needs to be added to a workspace.
Choose this operation when: an existing Map needs to be removed.

### Fabric 435 — Items_GetMap

This sibling reads a Map's properties rather than deleting it.

Choose Fabric 435 when: a Map's current properties need to be inspected, with no change intended.
Choose this operation when: the Map should be removed from the workspace.

### Fabric 436 — Items_UpdateMap

This sibling modifies a Map's display name or description in place rather than permanently removing it.

Choose Fabric 436 when: the Map should keep existing but with different metadata.
Choose this operation when: the Map itself should no longer exist in the workspace.

### Fabric 437 — Items_GetMapDefinition

This sibling retrieves a Map's definition payload rather than deleting the item.

Choose Fabric 437 when: the Map's current layer configuration needs to be read, perhaps before deciding whether to remove it.
Choose this operation when: the decision to remove the Map has already been made.

### Fabric 438 — Items_UpdateMapDefinition

This sibling replaces a Map's definition payload rather than deleting the item.

Choose Fabric 438 when: the Map should be kept but its layers and data sources replaced.
Choose this operation when: the Map should be removed entirely, not reconfigured.
