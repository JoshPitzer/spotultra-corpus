---
plane: PowerBI
spotultra_id: "67"
operation_id: Apps_GetDashboards
capability: apps/installed-apps/list-dashboards
method: GET
path: /v1.0/myorg/apps/{appId}/dashboards
host: api.powerbi.com
is_write: false
document: when-to-use
---

# PowerBI 67 — Apps_GetDashboards

## Use this when

- You have an app's id and want every dashboard published inside that app.
- You need each dashboard's id inside an app before drilling into a specific dashboard or its tiles.
- You want the web or embed URL for the dashboards in one app so you can display or link to them.
- You want to check whether the dashboards in an app are read-only.
