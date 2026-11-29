---
plane: PowerBI
spotultra_id: "148"
operation_id: Tiles_GenerateTokenInGroup
capability: dashboards/dashboard-tokens/generate-tile-token
method: POST
path: /v1.0/myorg/groups/{groupId}/dashboards/{dashboardId}/tiles/{tileId}/GenerateToken
host: api.powerbi.com
is_write: true
document: disambiguation
---

# PowerBI 148 — Tiles_GenerateTokenInGroup

## Commonly confused with

### PowerBI 144 — Dashboards_GenerateTokenInGroup

This id generates an embed token scoped to a single dashboard tile; sibling 144 generates an embed token for an entire dashboard.

Choose PowerBI 144 when: you're embedding the complete dashboard, not an individual tile.
Choose this operation when: you're embedding just one tile from a dashboard, not the whole dashboard.
