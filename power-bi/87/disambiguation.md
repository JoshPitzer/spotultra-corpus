---
plane: PowerBI
spotultra_id: "87"
operation_id: Dashboards_GetTile
capability: dashboards/dashboard-tiles/get-tile
method: GET
path: /v1.0/myorg/dashboards/{dashboardId}/tiles/{tileId}
host: api.powerbi.com
is_write: false
document: disambiguation
---

# PowerBI 87 — Dashboards_GetTile

## Commonly confused with

### PowerBI 86 — Dashboards_GetTiles

Distinguishing rule: single-item versus full-list retrieval — this sibling returns every tile on the dashboard rather than just one.

Choose PowerBI 86 when: you want to see all the tiles on the dashboard, not just one you already have the ID for.
Choose this operation when: you know the specific tile's ID and only need that one tile.

### PowerBI 88 — Dashboards_CloneTile

Distinguishing rule: read versus write — this sibling creates a copy of a tile on another dashboard rather than retrieving an existing tile's details.

Choose PowerBI 88 when: you want to duplicate this tile onto a different dashboard.
Choose this operation when: you only want to read the tile's current details, with no change made.

### PowerBI 145 — Dashboards_GetTilesInGroup

Distinguishing rule: My-workspace-versus-workspace scope plus full-list versus single-item — this sibling lists every tile on a dashboard that lives in a specific named workspace (group), not one tile from your own My workspace.

Choose PowerBI 145 when: you need the full tile list from a dashboard in a shared workspace.
Choose this operation when: you need one specific tile from a dashboard in your own My workspace.

### PowerBI 146 — Dashboards_GetTileInGroup

Distinguishing rule: My-workspace-versus-workspace scope — this sibling retrieves a single tile from a dashboard in a specific named workspace (group) rather than the caller's own My workspace.

Choose PowerBI 146 when: the dashboard the tile belongs to is in a shared workspace rather than your personal My workspace.
Choose this operation when: the dashboard is in your own My workspace.

### PowerBI 147 — Dashboards_CloneTileInGroup

Distinguishing rule: this sibling combines both differences — it clones a tile (a write) sourced from a dashboard in a specific named workspace, rather than reading one tile from My workspace.

Choose PowerBI 147 when: you want to clone a tile whose source dashboard is in a shared workspace.
Choose this operation when: you only want to read one tile's details from a dashboard in your own My workspace.
