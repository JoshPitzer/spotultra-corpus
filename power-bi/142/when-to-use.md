---
plane: PowerBI
spotultra_id: "142"
operation_id: Dashboards_DeleteDashboardInGroup
capability: dashboards/dashboards/delete
method: DELETE
path: /v1.0/myorg/groups/{groupId}/dashboards/{dashboardId}
host: api.powerbi.com
is_write: true
document: when-to-use
---

# PowerBI 142 — Dashboards_DeleteDashboardInGroup

## Use this when

- You want to permanently remove a dashboard from a specific team or shared workspace, given both the workspace ID and dashboard ID.
- You're cleaning up outdated or unused dashboards from a group workspace.
- You already know the specific dashboard's ID within a specific workspace and want to delete exactly that one.
- You're building a multi-tenant embedded solution, calling as a service principal profile, that needs to remove a dashboard from a customer's workspace.
