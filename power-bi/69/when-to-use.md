---
plane: PowerBI
spotultra_id: "69"
operation_id: Apps_GetTiles
capability: apps/installed-apps/list-tiles
method: GET
path: /v1.0/myorg/apps/{appId}/dashboards/{dashboardId}/tiles
host: api.powerbi.com
is_write: false
document: when-to-use
---

# PowerBI 69 — Apps_GetTiles

## Use this when

- You have an app id and a dashboard id and want every tile pinned to that dashboard.
- You need each tile's id before requesting a single tile's details.
- You want to find which report or dataset a dashboard's tiles were built from.
- You want the embed information for all of a dashboard's tiles at once, for example to render the dashboard yourself.
