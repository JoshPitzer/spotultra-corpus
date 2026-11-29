---
plane: PowerBI
spotultra_id: "67"
operation_id: Apps_GetDashboards
capability: apps/installed-apps/list-dashboards
method: GET
path: /v1.0/myorg/apps/{appId}/dashboards
host: api.powerbi.com
is_write: false
document: use-cases
---

# PowerBI 67 — Apps_GetDashboards

## 1. Populating a dashboard picker for one app

A person has opened a specific Power BI app and wants to see every dashboard published inside it so they can choose one to view. This operation returns the full dashboard list for that app in one call.

## 2. Finding a dashboard's id before requesting its tiles

Someone wants the tiles on a dashboard but only has the app id, not the dashboard id. Listing the app's dashboards surfaces the dashboard ids needed for the next step.

## 3. Checking which dashboards in an app are read-only

A person wants to know, across all dashboards published inside an app, which ones they can only view versus edit. This operation returns the `isReadOnly` flag for every dashboard in the app.
