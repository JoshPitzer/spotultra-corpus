---
plane: PowerBI
spotultra_id: "142"
operation_id: Dashboards_DeleteDashboardInGroup
capability: dashboards/dashboards/delete
method: DELETE
path: /v1.0/myorg/groups/{groupId}/dashboards/{dashboardId}
host: api.powerbi.com
is_write: true
document: use-cases
---

# PowerBI 142 — Dashboards_DeleteDashboardInGroup

## 1. Removing an outdated team dashboard

A workspace admin has a dashboard in a shared team workspace that no longer reflects current metrics and wants it gone for good. This operation deletes that specific dashboard by its ID within that workspace.

## 2. Cleaning up after a project wraps

A dashboard that supported a now-completed team project sits unused in a group workspace. This operation removes it, keeping the workspace's dashboard list limited to what's still relevant.

## 3. Removing a dashboard from a customer workspace

A multi-tenant embedded app, authenticating as a service principal profile, needs to remove a dashboard from a specific customer's workspace as part of an offboarding flow. This operation deletes the dashboard from that workspace on the app's behalf.
