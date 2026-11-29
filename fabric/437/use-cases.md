---
plane: Fabric
spotultra_id: "437"
operation_id: Items_GetMapDefinition
capability: maps/map/get-definition
method: POST
path: /v1/workspaces/{workspaceId}/maps/{mapId}/getDefinition
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 437 — Items_GetMapDefinition

## 1. Exporting a Map's configuration for reuse elsewhere

A team wants to replicate a working Map's base map, data sources, and layer styling in another workspace. Retrieving the Map's definition gives them the exact `parts` payload they can later use to create or update a Map elsewhere with the same configuration.

## 2. Diagnosing why a Map's layer isn't displaying correctly

A layer on a Map isn't rendering as expected, and an engineer needs to see the actual `layerSources` and `layerSettings` configuration rather than guessing from the Map's name and description. Retrieving the definition returns the full structured content the Map uses to render.

## 3. Taking a backup of a Map's configuration before an update

A caller is about to overwrite a Map's definition and wants a safety copy of the current one first, in case the change needs to be reverted. Retrieving the Map's definition captures its current `parts` payload before the update proceeds.
