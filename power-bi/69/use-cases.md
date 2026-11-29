---
plane: PowerBI
spotultra_id: "69"
operation_id: Apps_GetTiles
capability: apps/installed-apps/list-tiles
method: GET
path: /v1.0/myorg/apps/{appId}/dashboards/{dashboardId}/tiles
host: api.powerbi.com
is_write: false
document: use-cases
---

# PowerBI 69 — Apps_GetTiles

## 1. Rendering a dashboard's tiles in a custom view

A person building their own display of a dashboard needs every tile's embed URL and layout span. Listing the dashboard's tiles returns all of that in one call.

## 2. Finding which report backs each tile

Someone wants to know which report or dataset each tile on a dashboard came from, so they can trace a number shown on a tile back to its source. This operation returns each tile's `reportId` and `datasetId`.

## 3. Getting tile ids before fetching one tile's details

A person needs a specific tile's id before they can request that single tile. Listing all the tiles on the dashboard surfaces the ids needed for the next step.
