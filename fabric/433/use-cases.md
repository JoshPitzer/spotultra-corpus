---
plane: Fabric
spotultra_id: "433"
operation_id: Items_CreateMap
capability: maps/map/create
method: POST
path: /v1/workspaces/{workspaceId}/maps
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 433 — Items_CreateMap

## 1. Standing up a new geospatial dashboard for a project

A team wants a new Map item to start visualizing shipment locations from a Lakehouse. Creating the Map with just a `displayName` and `description` gives them a place to build out layers and data sources afterward.

## 2. Deploying a fully configured Map in a single call

A team has already designed a Map's base map, data sources, and layer styling and wants to publish it directly rather than building it up interactively. Supplying a `definition` (a `map.json` part, and optionally `queries` and `.platform` parts) at creation time produces a Map that's immediately configured with those layers.

## 3. Organizing a new Map into a specific workspace folder

A workspace uses folders to separate items by team or project, and a new Map needs to land in a particular one rather than the workspace root. Passing `folderId` at creation places the new Map directly into that folder.
