---
plane: PowerBI
spotultra_id: "86"
operation_id: Dashboards_GetTiles
capability: dashboards/dashboard-tiles/list-tiles
method: GET
path: /v1.0/myorg/dashboards/{dashboardId}/tiles
host: api.powerbi.com
is_write: false
document: disambiguation
---

# PowerBI 86 — Dashboards_GetTiles

## Commonly confused with

### PowerBI 87 — Dashboards_GetTile

Distinguishing rule: full-list versus single-item retrieval — this sibling fetches one specific tile by ID rather than every tile on the dashboard.

Choose PowerBI 87 when: you already know the tile's ID and only need that one tile's details.
Choose this operation when: you need to see every tile on the dashboard, not just one.

### PowerBI 88 — Dashboards_CloneTile

Distinguishing rule: read versus write — this sibling creates a copy of a tile on another dashboard rather than listing what's already there.

Choose PowerBI 88 when: you want to duplicate an existing tile onto a different dashboard.
Choose this operation when: you only want to see what tiles already exist, with no change made.

### PowerBI 145 — Dashboards_GetTilesInGroup

Distinguishing rule: My-workspace-versus-workspace scope — this sibling lists tiles on a dashboard that lives in a specific named workspace (group) rather than the caller's own My workspace.

Choose PowerBI 145 when: the dashboard belongs to a shared workspace rather than your personal My workspace.
Choose this operation when: the dashboard is in your own My workspace.

### PowerBI 146 — Dashboards_GetTileInGroup

Distinguishing rule: this sibling combines both differences — it retrieves a single tile (not the full list) and does so from a specific named workspace (not My workspace).

Choose PowerBI 146 when: you need one specific tile from a dashboard in a shared workspace.
Choose this operation when: you need the full list of tiles from a dashboard in your own My workspace.

### PowerBI 147 — Dashboards_CloneTileInGroup

Distinguishing rule: this sibling combines both differences — it clones a tile (a write) sourced from a dashboard in a specific named workspace, rather than listing tiles from My workspace.

Choose PowerBI 147 when: you want to clone a tile whose source dashboard is in a shared workspace.
Choose this operation when: you only want to see what tiles already exist on a dashboard in your own My workspace.
