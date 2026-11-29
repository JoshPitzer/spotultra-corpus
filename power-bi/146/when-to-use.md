---
plane: PowerBI
spotultra_id: "146"
operation_id: Dashboards_GetTileInGroup
capability: dashboards/dashboard-tiles/get-tile
method: GET
path: /v1.0/myorg/groups/{groupId}/dashboards/{dashboardId}/tiles/{tileId}
host: api.powerbi.com
is_write: false
document: when-to-use
---

# PowerBI 146 — Dashboards_GetTileInGroup

## Use this when

- You already know a tile's ID on a shared workspace dashboard and want just that tile's details.
- You want to confirm the title, size, or embed URL of one specific tile on a team's dashboard.
- You need to check which report or dataset backs one particular tile on a workspace dashboard.
- You're refreshing the embed data for a single tile from a shared dashboard you're displaying elsewhere.
- You're building an embedded-analytics integration, using a service principal, that needs one specific tile from a workspace dashboard.
