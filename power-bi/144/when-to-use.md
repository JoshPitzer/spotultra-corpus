---
plane: PowerBI
spotultra_id: "144"
operation_id: Dashboards_GenerateTokenInGroup
capability: dashboards/dashboard-tokens/generate-dashboard-token
method: POST
path: /v1.0/myorg/groups/{groupId}/dashboards/{dashboardId}/GenerateToken
host: api.powerbi.com
is_write: true
document: when-to-use
---

# PowerBI 144 — Dashboards_GenerateTokenInGroup

## Use this when

- You're embedding a whole dashboard into a customer-facing application and need a token to authorize viewing it.
- You want end users without their own Power BI accounts to see a specific dashboard through your app.
- You need to enforce row-level security so different end users see different data on the same embedded dashboard.
- You want a token whose lifetime is shorter than the default, for a time-limited embedding session.
- You're building or refreshing an embed token as part of a "Power BI embedded for your customers" integration.
- You need a token generated on behalf of a service principal to embed a dashboard in an unattended app.
