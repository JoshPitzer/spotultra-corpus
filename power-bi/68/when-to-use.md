---
plane: PowerBI
spotultra_id: "68"
operation_id: Apps_GetDashboard
capability: apps/installed-apps/get-dashboard
method: GET
path: /v1.0/myorg/apps/{appId}/dashboards/{dashboardId}
host: api.powerbi.com
is_write: false
document: when-to-use
---

# PowerBI 68 — Apps_GetDashboard

## Use this when

- You already have an app id and a dashboard id and want that dashboard's display name, URLs, or read-only status.
- You want to refresh one dashboard's details without re-listing every dashboard in the app.
- You need the embed or web URL for one specific dashboard you've already identified.
- You want to confirm whether one particular dashboard in an app is read-only.
