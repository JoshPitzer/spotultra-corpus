---
plane: PowerBI
spotultra_id: "70"
operation_id: Apps_GetTile
capability: apps/installed-apps/get-tile
method: GET
path: /v1.0/myorg/apps/{appId}/dashboards/{dashboardId}/tiles/{tileId}
host: api.powerbi.com
is_write: false
document: when-to-use
---

# PowerBI 70 — Apps_GetTile

## Use this when

- You already have an app id, dashboard id, and tile id and want that one tile's title, layout, or embed details.
- You want to confirm which report or dataset one specific tile was built from.
- You need to refresh a single tile's embed information without re-listing every tile on the dashboard.
- You've already identified a tile from a broader list and now want just its own details.
