---
plane: PowerBI
spotultra_id: "144"
operation_id: Dashboards_GenerateTokenInGroup
capability: dashboards/dashboard-tokens/generate-dashboard-token
method: POST
path: /v1.0/myorg/groups/{groupId}/dashboards/{dashboardId}/GenerateToken
host: api.powerbi.com
is_write: true
document: disambiguation
---

# PowerBI 144 — Dashboards_GenerateTokenInGroup

## Commonly confused with

### PowerBI 148 — Tiles_GenerateTokenInGroup

This id generates an embed token for an entire dashboard; sibling 148 generates an embed token scoped to a single dashboard tile.

Choose PowerBI 148 when: you're embedding just one tile from a dashboard, not the whole dashboard.
Choose this operation when: you're embedding the complete dashboard, not an individual tile.
