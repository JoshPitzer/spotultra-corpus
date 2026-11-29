---
plane: PowerBI
spotultra_id: "148"
operation_id: Tiles_GenerateTokenInGroup
capability: dashboards/dashboard-tokens/generate-tile-token
method: POST
path: /v1.0/myorg/groups/{groupId}/dashboards/{dashboardId}/tiles/{tileId}/GenerateToken
host: api.powerbi.com
is_write: true
document: when-to-use
---

# PowerBI 148 — Tiles_GenerateTokenInGroup

## Use this when

- You're embedding a single dashboard tile into a customer-facing application and need a token to authorize viewing it.
- You want end users without their own Power BI accounts to see one specific visual, not the whole dashboard.
- You need to enforce row-level security so different end users see different data on the same embedded tile.
- You want a token whose lifetime is shorter than the default, for a time-limited embedded tile view.
- You're placing a single Power BI tile inside a custom layout where the surrounding dashboard isn't shown.
- You need a token generated on behalf of a service principal to embed one tile in an unattended app.
