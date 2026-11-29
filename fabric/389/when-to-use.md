---
plane: Fabric
spotultra_id: "389"
operation_id: Items_UpdateKQLDashboard
capability: kql/kql-dashboard/update
method: PATCH
path: /v1/workspaces/{workspaceId}/kqlDashboards/{kqlDashboardId}
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 389 — Items_UpdateKQLDashboard

## Use this when

- You want to rename an existing KQL dashboard.
- You need to update a dashboard's description to better reflect what it monitors.
- You're standardizing naming conventions across a workspace's dashboards.
- You want to correct a typo in a dashboard's display name or description.
- You're updating dashboard metadata as part of ongoing housekeeping, without touching its tiles or queries.
- You already know the dashboard's ID and only its name or description needs to change.
