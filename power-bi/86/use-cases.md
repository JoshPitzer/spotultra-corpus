---
plane: PowerBI
spotultra_id: "86"
operation_id: Dashboards_GetTiles
capability: dashboards/dashboard-tiles/list-tiles
method: GET
path: /v1.0/myorg/dashboards/{dashboardId}/tiles
host: api.powerbi.com
is_write: false
document: use-cases
---

# PowerBI 86 — Dashboards_GetTiles

## 1. Reviewing everything pinned to a personal dashboard

A user built a dashboard in their My workspace over time by pinning visuals from several reports and wants a complete inventory of what's on it. Listing the tiles returns every tile's title, size, and the report or dataset it came from, in one call.

## 2. Finding a tile's ID before acting on it

Before renaming a tile reference in an automation script or looking up a specific tile's embed details, a developer needs the tile's ID. Listing the tiles on the dashboard surfaces every tile's `id` alongside its title, making it easy to identify the right one.

## 3. Checking which reports feed a personal dashboard

A user wants to know which underlying reports and datasets their dashboard's tiles are built from before making changes to those reports. Listing the tiles returns each tile's `reportId` and `datasetId` where applicable, showing the dependency at a glance.
