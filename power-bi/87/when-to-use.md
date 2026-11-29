---
plane: PowerBI
spotultra_id: "87"
operation_id: Dashboards_GetTile
capability: dashboards/dashboard-tiles/get-tile
method: GET
path: /v1.0/myorg/dashboards/{dashboardId}/tiles/{tileId}
host: api.powerbi.com
is_write: false
document: when-to-use
---

# PowerBI 87 — Dashboards_GetTile

## Use this when

- You already know a tile's ID and want just that tile's details, not the whole dashboard's tiles.
- You want to confirm the title, size, or embed URL of one specific tile on your own dashboard.
- You need to check which report or dataset backs one particular tile on your My workspace dashboard.
- You're refreshing the embed data for a single tile you're displaying elsewhere.
- You want to verify that a specific tile still exists on your dashboard before referencing it in a script.
