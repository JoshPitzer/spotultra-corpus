---
plane: Fabric
spotultra_id: "433"
operation_id: Items_CreateMap
capability: maps/map/create
method: POST
path: /v1/workspaces/{workspaceId}/maps
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 433 — Items_CreateMap

## Use this when

- I want to create a brand-new geospatial Map item in a workspace.
- I need to set up an empty Map shell now and configure its layers and data sources later.
- I want to create a fully configured Map in one step, supplying its base map, data sources, and layer styling upfront.
- I'm provisioning a Map in a specific folder within a workspace rather than at the workspace root.
- I want a new Map to carry a particular sensitivity label as soon as it's created.
- I'm setting up a Map that visualizes data from a Lakehouse, KQL database, Ontology, or external connection and need the item to exist before wiring up its layers.
- I need to replicate a working Map's definition into a new item in the same or a different workspace.
