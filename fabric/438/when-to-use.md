---
plane: Fabric
spotultra_id: "438"
operation_id: Items_UpdateMapDefinition
capability: maps/map/update-definition
method: POST
path: /v1/workspaces/{workspaceId}/maps/{mapId}/updateDefinition
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 438 — Items_UpdateMapDefinition

## Use this when

- I need to change which data sources or layers a Map draws from.
- I want to restyle a Map's layers — colors, bubble sizes, heatmap intensity, or marker icons — by pushing a new definition.
- I've edited a Map's base map style, zoom, or theme and need to push those changes into the item.
- I want to replace a Map's entire configuration with one I previously exported from another Map.
- I need to restore a Map to a known-good definition after a bad configuration change.
- I want the Map's item metadata (like its display name) synced from its `.platform` file at the same time I update its layers.
- I'm scripting bulk updates to a set of Maps' layer configurations from saved definition files.
