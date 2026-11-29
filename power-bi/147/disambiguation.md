---
plane: PowerBI
spotultra_id: "147"
operation_id: Dashboards_CloneTileInGroup
capability: dashboards/dashboard-tiles/clone-tile
method: POST
path: /v1.0/myorg/groups/{groupId}/dashboards/{dashboardId}/tiles/{tileId}/Clone
host: api.powerbi.com
is_write: true
document: disambiguation
---

# PowerBI 147 — Dashboards_CloneTileInGroup

## Commonly confused with

### PowerBI 86 — Dashboards_GetTiles

Distinguishing rule: write versus read, plus workspace-versus-My-workspace scope — this sibling only lists the tiles already on a dashboard in the caller's own My workspace and makes no change.

Choose PowerBI 86 when: you just want to see what tiles already exist on a dashboard in your own My workspace.
Choose this operation when: you want to duplicate a tile whose source dashboard is in a specific named workspace.

### PowerBI 87 — Dashboards_GetTile

Distinguishing rule: write versus read, plus workspace-versus-My-workspace scope — this sibling only retrieves one existing tile's details from the caller's own My workspace and makes no change.

Choose PowerBI 87 when: you just want to read a specific tile's current details from a dashboard in your own My workspace.
Choose this operation when: you want to create a copy of a tile from a dashboard in a named workspace.

### PowerBI 88 — Dashboards_CloneTile

Distinguishing rule: workspace-versus-My-workspace source — this sibling clones a tile whose source dashboard is in the caller's own My workspace rather than a specific named workspace.

Choose PowerBI 88 when: the tile you're cloning lives on a dashboard in your own My workspace.
Choose this operation when: the tile you're cloning lives on a dashboard in a specific named workspace.

### PowerBI 145 — Dashboards_GetTilesInGroup

Distinguishing rule: write versus read — this sibling only lists tiles on a dashboard in the same named workspace and makes no change.

Choose PowerBI 145 when: you just want to see what tiles already exist on the workspace dashboard.
Choose this operation when: you want to clone a tile whose source dashboard is in that named workspace.

### PowerBI 146 — Dashboards_GetTileInGroup

Distinguishing rule: write versus read — this sibling only retrieves one existing tile's details from a dashboard in the same named workspace and makes no change.

Choose PowerBI 146 when: you just want to read a specific tile's details from the workspace dashboard.
Choose this operation when: you want to create a copy of that tile on another dashboard.
