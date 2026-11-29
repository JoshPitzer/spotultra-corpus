---
plane: PowerBI
spotultra_id: "88"
operation_id: Dashboards_CloneTile
capability: dashboards/dashboard-tiles/clone-tile
method: POST
path: /v1.0/myorg/dashboards/{dashboardId}/tiles/{tileId}/Clone
host: api.powerbi.com
is_write: true
document: disambiguation
---

# PowerBI 88 — Dashboards_CloneTile

## Commonly confused with

### PowerBI 86 — Dashboards_GetTiles

Distinguishing rule: write versus read — this sibling only lists the tiles already on a dashboard and makes no change.

Choose PowerBI 86 when: you just want to see what tiles already exist on a dashboard.
Choose this operation when: you want to duplicate a tile from your My workspace dashboard onto another dashboard.

### PowerBI 87 — Dashboards_GetTile

Distinguishing rule: write versus read — this sibling only retrieves one existing tile's details and makes no change.

Choose PowerBI 87 when: you just want to read a specific tile's current details.
Choose this operation when: you want to create a copy of a tile from your My workspace dashboard on another dashboard.

### PowerBI 145 — Dashboards_GetTilesInGroup

Distinguishing rule: write versus read — this sibling only lists tiles on a dashboard in a specific named workspace (group) and makes no change.

Choose PowerBI 145 when: you just want to see what tiles already exist on a dashboard in a shared workspace.
Choose this operation when: you want to clone a tile whose source dashboard is in your My workspace.

### PowerBI 146 — Dashboards_GetTileInGroup

Distinguishing rule: write versus read — this sibling only retrieves one existing tile's details from a dashboard in a specific named workspace (group) and makes no change.

Choose PowerBI 146 when: you just want to read a specific tile's details from a dashboard in a shared workspace.
Choose this operation when: you want to clone a tile whose source dashboard is in your My workspace.

### PowerBI 147 — Dashboards_CloneTileInGroup

Distinguishing rule: My-workspace-versus-workspace source — this sibling clones a tile whose source dashboard is in a specific named workspace (group) rather than the caller's own My workspace.

Choose PowerBI 147 when: the tile you're cloning lives on a dashboard in a shared workspace rather than your personal My workspace.
Choose this operation when: the tile you're cloning lives on a dashboard in your own My workspace.
