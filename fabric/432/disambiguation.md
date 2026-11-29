---
plane: Fabric
spotultra_id: "432"
operation_id: Items_ListMaps
capability: maps/map/list
method: GET
path: /v1/workspaces/{workspaceId}/maps
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 432 — Items_ListMaps

## Commonly confused with

### Fabric 433 — Items_CreateMap

This sibling creates a new Map item rather than listing existing ones.

Choose Fabric 433 when: a Map doesn't exist yet and needs to be created in the workspace.
Choose this operation when: the goal is to see the Maps that already exist.

### Fabric 434 — Items_DeleteMap

This sibling removes an existing Map rather than listing them.

Choose Fabric 434 when: a specific Map, already identified, needs to be permanently or soft-deleted.
Choose this operation when: the goal is to see what Maps exist, not remove any of them.

### Fabric 435 — Items_GetMap

This sibling retrieves ONE specific Map's properties by ID rather than listing ALL Maps in the workspace.

Choose Fabric 435 when: the Map's ID is already known and only that one Map's properties are needed.
Choose this operation when: the full set of Maps in a workspace (or folder) needs to be enumerated.

### Fabric 436 — Items_UpdateMap

This sibling changes a Map's display name or description rather than listing Maps.

Choose Fabric 436 when: an existing Map's metadata needs to change.
Choose this operation when: the goal is only to see which Maps exist, with no changes intended.

### Fabric 437 — Items_GetMapDefinition

This sibling retrieves one Map's full geospatial definition payload (its layers, data sources, and styling) rather than the basic item list.

Choose Fabric 437 when: the actual map content — layers, base map, data sources — of one specific Map needs to be inspected.
Choose this operation when: only the basic inventory of Maps in a workspace is needed, not any Map's internal content.

### Fabric 438 — Items_UpdateMapDefinition

This sibling replaces a Map's full geospatial definition payload rather than listing Maps.

Choose Fabric 438 when: the layers or configuration of an existing Map need to be overwritten.
Choose this operation when: the task is to enumerate Maps, not modify any of their content.
