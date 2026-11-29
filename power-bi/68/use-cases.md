---
plane: PowerBI
spotultra_id: "68"
operation_id: Apps_GetDashboard
capability: apps/installed-apps/get-dashboard
method: GET
path: /v1.0/myorg/apps/{appId}/dashboards/{dashboardId}
host: api.powerbi.com
is_write: false
document: use-cases
---

# PowerBI 68 — Apps_GetDashboard

## 1. Opening one dashboard's details after picking it from a list

A person has already listed an app's dashboards and picked one by its id. This operation fetches that single dashboard's display name and URLs directly.

## 2. Refreshing a saved dashboard's link

Someone stored a dashboard id and app id earlier and now wants the current embed URL to display the dashboard again, without re-listing every dashboard in the app.

## 3. Checking whether one dashboard is editable

A person wants to know if a specific dashboard they already identified is read-only before trying to change it. Fetching that one dashboard returns its `isReadOnly` status directly.
