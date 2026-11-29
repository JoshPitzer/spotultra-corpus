---
plane: PowerBI
spotultra_id: "145"
operation_id: Dashboards_GetTilesInGroup
capability: dashboards/dashboard-tiles/list-tiles
method: GET
path: /v1.0/myorg/groups/{groupId}/dashboards/{dashboardId}/tiles
host: api.powerbi.com
is_write: false
document: when-to-use
---

# PowerBI 145 — Dashboards_GetTilesInGroup

## Use this when

- You want to see every tile currently pinned to a dashboard that lives in a shared workspace.
- You need the tile IDs on a workspace dashboard before doing anything else with a specific tile.
- You're checking which reports or datasets a team's dashboard is built from.
- You want to confirm the layout (row and column span) of the tiles on a workspace dashboard.
- You're building an embedded-analytics integration, using a service principal, that needs to enumerate a workspace dashboard's tiles.
- You're auditing what's pinned to a dashboard shared across a workspace before making changes to it.
