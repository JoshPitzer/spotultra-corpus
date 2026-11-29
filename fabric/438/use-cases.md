---
plane: Fabric
spotultra_id: "438"
operation_id: Items_UpdateMapDefinition
capability: maps/map/update-definition
method: POST
path: /v1/workspaces/{workspaceId}/maps/{mapId}/updateDefinition
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 438 — Items_UpdateMapDefinition

## 1. Swapping a Map's data source to a new Lakehouse

A team migrated their data to a new Lakehouse and needs an existing Map to point its layers at the new source instead of the old one. Pushing an updated definition with the new `dataSources` and `layerSources` entries replaces the Map's configuration to match.

## 2. Restyling a Map's layers for a new color scheme

A Map's bubble and polygon colors no longer match a project's updated branding. Submitting a new definition with updated `layerSettings` (colors, opacity, marker options) replaces the visual styling across the Map's layers.

## 3. Restoring a Map after a bad configuration change

A Map's definition was accidentally broken by an unrelated change, and a previously exported, known-good definition needs to be put back. Calling update-definition with that saved `parts` payload restores the Map to its prior working configuration.
