---
plane: PowerBI
spotultra_id: "88"
operation_id: Dashboards_CloneTile
capability: dashboards/dashboard-tiles/clone-tile
method: POST
path: /v1.0/myorg/dashboards/{dashboardId}/tiles/{tileId}/Clone
host: api.powerbi.com
is_write: true
document: when-to-use
---

# PowerBI 88 — Dashboards_CloneTile

## Use this when

- You want to copy a tile from a dashboard in your My workspace onto another dashboard.
- You're duplicating a useful tile from your personal dashboard onto a shared team dashboard.
- You need a second copy of a tile on a different dashboard, rebound to a different report or dataset.
- You're rebuilding a dashboard layout and want to reuse a tile you already have rather than recreating it from scratch.
- You want to control where a cloned tile lands on the target dashboard if its position conflicts with an existing tile.
