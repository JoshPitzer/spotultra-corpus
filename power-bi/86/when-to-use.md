---
plane: PowerBI
spotultra_id: "86"
operation_id: Dashboards_GetTiles
capability: dashboards/dashboard-tiles/list-tiles
method: GET
path: /v1.0/myorg/dashboards/{dashboardId}/tiles
host: api.powerbi.com
is_write: false
document: when-to-use
---

# PowerBI 86 — Dashboards_GetTiles

## Use this when

- You want to see every tile currently pinned to one of your own dashboards.
- You need the tile IDs on a dashboard in your My workspace before doing anything else with a specific tile.
- You're checking which reports or datasets a dashboard in your My workspace is built from.
- You want to confirm the layout (row and column span) of the tiles on your dashboard.
- You're building a script that needs to enumerate all tiles on a personal dashboard before processing them one by one.
- You want the embed URLs for the tiles on your own dashboard so you can display them elsewhere.
