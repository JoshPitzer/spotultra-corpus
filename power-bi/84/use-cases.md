---
plane: PowerBI
spotultra_id: "84"
operation_id: Dashboards_DeleteDashboard
capability: dashboards/dashboards/delete
method: DELETE
path: /v1.0/myorg/dashboards/{dashboardId}
host: api.powerbi.com
is_write: true
document: use-cases
---

# PowerBI 84 — Dashboards_DeleteDashboard

## 1. Removing an outdated personal dashboard

A user has a dashboard in My workspace that no longer reflects current metrics and wants it gone for good. This operation deletes that specific dashboard by its ID.

## 2. Cleaning up a test dashboard

After experimenting with pinned tiles on a scratch dashboard in My workspace, the user wants to remove it once testing is done. This operation deletes the dashboard so it no longer clutters the workspace.

## 3. Retiring a dashboard after a project ends

A dashboard that supported a now-completed personal project sits unused in My workspace. This operation removes it, keeping the workspace's dashboard list limited to what's still relevant.
