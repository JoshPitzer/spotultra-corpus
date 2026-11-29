---
plane: Fabric
spotultra_id: "437"
operation_id: Items_GetMapDefinition
capability: maps/map/get-definition
method: POST
path: /v1/workspaces/{workspaceId}/maps/{mapId}/getDefinition
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 437 — Items_GetMapDefinition

## Use this when

- I need to see exactly which base map style, data sources, and layers a Map is configured with.
- I want to export a Map's definition so it can be reviewed, versioned, or reused in another Map.
- I'm troubleshooting why a Map's layers aren't rendering as expected and need to inspect its actual configuration.
- I want to back up a Map's definition before making changes to its layers or data sources.
- I need the current definition of a Map as the starting point for an update, so I can modify it before writing it back.
- I'm auditing which Lakehouses, KQL databases, Ontologies, or connections a Map draws data from.
