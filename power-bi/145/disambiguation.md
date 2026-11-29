---
plane: PowerBI
spotultra_id: "145"
operation_id: Dashboards_GetTilesInGroup
capability: dashboards/dashboard-tiles/list-tiles
method: GET
path: /v1.0/myorg/groups/{groupId}/dashboards/{dashboardId}/tiles
host: api.powerbi.com
is_write: false
document: disambiguation
---

# PowerBI 145 — Dashboards_GetTilesInGroup

## Commonly confused with

### PowerBI 86 — Dashboards_GetTiles

Distinguishing rule: workspace-versus-My-workspace scope — this sibling lists tiles on a dashboard in the caller's own My workspace instead of a specific named workspace (group).

Choose PowerBI 86 when: the dashboard is in your own My workspace rather than a shared workspace.
Choose this operation when: the dashboard belongs to a specific named workspace.

### PowerBI 87 — Dashboards_GetTile

Distinguishing rule: full-list versus single-item retrieval — this sibling fetches one specific tile by ID rather than every tile on the dashboard, and it does so from the caller's own My workspace, not a named workspace.

Choose PowerBI 87 when: you already know the tile's ID and only need that one tile, and the dashboard is in your own My workspace.
Choose this operation when: you need every tile on a dashboard that belongs to a specific named workspace.

### PowerBI 88 — Dashboards_CloneTile

Distinguishing rule: write versus read — this sibling clones a tile from the caller's own My workspace to another dashboard rather than listing what's already there.

Choose PowerBI 88 when: you want to duplicate a tile that's on a dashboard in your own My workspace.
Choose this operation when: you only want to see what tiles already exist on a dashboard in a specific named workspace, with no change made.

### PowerBI 146 — Dashboards_GetTileInGroup

Distinguishing rule: full-list versus single-item retrieval — this sibling fetches one specific tile by ID from the same named workspace rather than every tile on the dashboard.

Choose PowerBI 146 when: you already know the tile's ID and only need that one tile from the workspace dashboard.
Choose this operation when: you need every tile on the workspace dashboard, not just one.

### PowerBI 147 — Dashboards_CloneTileInGroup

Distinguishing rule: write versus read — this sibling clones a tile from a dashboard in a named workspace to another dashboard rather than listing what's already there.

Choose PowerBI 147 when: you want to duplicate a tile that's on a dashboard in a named workspace.
Choose this operation when: you only want to see what tiles already exist on the dashboard, with no change made.
