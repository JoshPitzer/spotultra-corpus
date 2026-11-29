---
plane: PowerBI
spotultra_id: "147"
operation_id: Dashboards_CloneTileInGroup
capability: dashboards/dashboard-tiles/clone-tile
method: POST
path: /v1.0/myorg/groups/{groupId}/dashboards/{dashboardId}/tiles/{tileId}/Clone
host: api.powerbi.com
is_write: true
document: when-to-use
---

# PowerBI 147 — Dashboards_CloneTileInGroup

## Use this when

- You want to copy a tile from a dashboard in a shared workspace onto another dashboard.
- You're duplicating a tile from a team dashboard onto a different workspace's dashboard.
- You need a second copy of a workspace tile on a different dashboard, rebound to a different report or dataset.
- You're rebuilding a workspace dashboard's layout and want to reuse a tile that already exists rather than recreating it from scratch.
- You're building an embedded-analytics integration, using a service principal, that needs to duplicate a tile from one workspace dashboard to another.
