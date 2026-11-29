---
plane: Fabric
spotultra_id: "433"
operation_id: Items_CreateMap
capability: maps/map/create
method: POST
path: /v1/workspaces/{workspaceId}/maps
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 433 — Items_CreateMap

## Commonly confused with

### Fabric 432 — Items_ListMaps

This sibling lists existing Maps in a workspace rather than creating a new one.

Choose Fabric 432 when: the goal is to see which Maps already exist, perhaps to check for a naming collision before creating one.
Choose this operation when: a new Map needs to be brought into existence.

### Fabric 434 — Items_DeleteMap

This sibling removes a Map, the inverse of this create operation.

Choose Fabric 434 when: an existing Map should be permanently or soft-deleted.
Choose this operation when: a new Map needs to be added to the workspace.

### Fabric 435 — Items_GetMap

This sibling retrieves an existing Map's properties rather than creating one.

Choose Fabric 435 when: a Map already exists and its current properties need to be read.
Choose this operation when: the Map doesn't exist yet and needs to be created.

### Fabric 436 — Items_UpdateMap

This sibling updates an EXISTING Map's display name or description rather than creating a NEW Map.

Choose Fabric 436 when: a Map already exists and only its display name or description needs to change.
Choose this operation when: no Map exists yet with the intended identity.

### Fabric 437 — Items_GetMapDefinition

This sibling retrieves an existing Map's definition payload rather than creating a new item.

Choose Fabric 437 when: a Map already exists and its current geospatial layer configuration needs to be inspected.
Choose this operation when: a new Map item needs to be created, optionally with a definition supplied upfront.

### Fabric 438 — Items_UpdateMapDefinition

This sibling replaces an existing Map's definition payload rather than creating a new item.

Choose Fabric 438 when: an existing Map's layers and data sources need to be overwritten with new content.
Choose this operation when: the Map does not exist yet and must be created first.
