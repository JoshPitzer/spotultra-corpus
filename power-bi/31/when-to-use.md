---
plane: PowerBI
spotultra_id: "31"
operation_id: Dashboards_GetDashboardsInGroupAsAdmin
capability: tenant-inventory-audit/admin-group-contents/dashboards
method: GET
path: /v1.0/myorg/admin/groups/{groupId}/dashboards
host: api.powerbi.com
is_write: false
document: when-to-use
---

# PowerBI 31 — Dashboards_GetDashboardsInGroupAsAdmin

## Use this when

- As a tenant administrator, you need to see every dashboard that exists in a specific workspace, without being a member of that workspace.
- You are auditing a workspace's Power BI content and need the dashboard inventory as part of that audit.
- You need to confirm whether a particular dashboard belongs to an app by checking the `appId` field on the workspace's dashboards.
- You want a dashboard's web URL or embed URL for an administrative report or tool, sourced directly from the tenant-admin view of the workspace.
- You need the tile layout (rows, columns, embed data) of dashboards in a workspace for an inventory or migration exercise.
- You are narrowing down or paging through a workspace's dashboards using OData filtering, top, and skip parameters as part of a larger tenant-wide sweep.
