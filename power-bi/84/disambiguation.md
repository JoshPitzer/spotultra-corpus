---
plane: PowerBI
spotultra_id: "84"
operation_id: Dashboards_DeleteDashboard
capability: dashboards/dashboards/delete
method: DELETE
path: /v1.0/myorg/dashboards/{dashboardId}
host: api.powerbi.com
is_write: true
document: disambiguation
---

# PowerBI 84 — Dashboards_DeleteDashboard

## Commonly confused with

### PowerBI 82 — Dashboards_GetDashboards

This lists all dashboards in My workspace rather than deleting one.

Choose PowerBI 82 when: you want to see all your dashboards, for example to find the ID of the one to remove.
Choose this operation when: you already know which dashboard to delete.

### PowerBI 83 — Dashboards_AddDashboard

This creates a new dashboard in My workspace rather than removing one.

Choose PowerBI 83 when: you need to add a new dashboard.
Choose this operation when: you need to remove an existing one.

### PowerBI 85 — Dashboards_GetDashboard

This retrieves a single dashboard's details by ID rather than deleting it.

Choose PowerBI 85 when: you want to view a dashboard's details before deciding what to do with it.
Choose this operation when: you're ready to permanently remove it.

### PowerBI 140 — Dashboards_GetDashboardsInGroup

This lists dashboards in a specific group workspace rather than deleting one from My workspace.

Choose PowerBI 140 when: you want to see the dashboards in a specific team workspace.
Choose this operation when: you need to delete a dashboard from My workspace.

### PowerBI 141 — Dashboards_AddDashboardInGroup

This creates a new dashboard in a specific group workspace rather than deleting one.

Choose PowerBI 141 when: you need to add a dashboard to a specific team workspace.
Choose this operation when: you need to remove a dashboard from My workspace.

### PowerBI 142 — Dashboards_DeleteDashboardInGroup

This deletes a dashboard from a specific named workspace (group) rather than the caller's own My workspace.

Choose PowerBI 142 when: the dashboard to delete lives in a specific team or shared workspace, identified by a group ID.
Choose this operation when: the dashboard to delete lives in your own personal My workspace.

### PowerBI 143 — Dashboards_GetDashboardInGroup

This retrieves a single dashboard's details from a specific group workspace rather than deleting anything.

Choose PowerBI 143 when: you want to view a dashboard's details in a specific group workspace.
Choose this operation when: you need to delete a dashboard from My workspace.

### Fabric 182 — Items_ListDashboards

This lists dashboards on the Fabric plane by workspace ID rather than deleting a dashboard on the Power BI plane.

Choose Fabric 182 when: you want to see dashboards in a workspace through the Fabric item API.
Choose this operation when: you need to permanently delete a dashboard from your Power BI My workspace.
