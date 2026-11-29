---
plane: PowerBI
spotultra_id: "146"
operation_id: Dashboards_GetTileInGroup
capability: dashboards/dashboard-tiles/get-tile
method: GET
path: /v1.0/myorg/groups/{groupId}/dashboards/{dashboardId}/tiles/{tileId}
host: api.powerbi.com
is_write: false
document: disambiguation
---

# PowerBI 146 — Dashboards_GetTileInGroup

## Commonly confused with

### PowerBI 86 — Dashboards_GetTiles

Distinguishing rule: full-list versus single-item retrieval, plus workspace-versus-My-workspace scope — this sibling lists every tile on a dashboard in the caller's own My workspace rather than one tile from a named workspace.

Choose PowerBI 86 when: you need every tile on a dashboard in your own My workspace.
Choose this operation when: you already know the tile's ID and need one tile from a dashboard in a specific named workspace.

### PowerBI 87 — Dashboards_GetTile

Distinguishing rule: workspace-versus-My-workspace scope — this sibling retrieves a single tile from a dashboard in the caller's own My workspace instead of a specific named workspace.

Choose PowerBI 87 when: the dashboard the tile belongs to is in your own My workspace rather than a shared workspace.
Choose this operation when: the dashboard belongs to a specific named workspace.

### PowerBI 88 — Dashboards_CloneTile

Distinguishing rule: write versus read, plus workspace-versus-My-workspace scope — this sibling clones a tile sourced from the caller's own My workspace rather than reading a tile from a named workspace.

Choose PowerBI 88 when: you want to clone a tile whose source dashboard is in your own My workspace.
Choose this operation when: you only want to read one tile's details from a dashboard in a specific named workspace.

### PowerBI 145 — Dashboards_GetTilesInGroup

Distinguishing rule: full-list versus single-item retrieval — this sibling lists every tile on the same named workspace's dashboard rather than one specific tile.

Choose PowerBI 145 when: you need every tile on the workspace dashboard, not just one.
Choose this operation when: you already know the tile's ID and only need that one tile.

### PowerBI 147 — Dashboards_CloneTileInGroup

Distinguishing rule: write versus read — this sibling clones a tile from a dashboard in the named workspace to another dashboard rather than reading an existing tile's details.

Choose PowerBI 147 when: you want to duplicate this tile onto a different dashboard.
Choose this operation when: you only want to read the tile's current details, with no change made.
