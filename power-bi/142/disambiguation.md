---
plane: PowerBI
spotultra_id: "142"
operation_id: Dashboards_DeleteDashboardInGroup
capability: dashboards/dashboards/delete
method: DELETE
path: /v1.0/myorg/groups/{groupId}/dashboards/{dashboardId}
host: api.powerbi.com
is_write: true
document: disambiguation
---

# PowerBI 142 — Dashboards_DeleteDashboardInGroup

## Commonly confused with

### PowerBI 82 — Dashboards_GetDashboards

This lists dashboards in My workspace rather than deleting one from a group workspace.

Choose PowerBI 82 when: you want to see the dashboards in My workspace.
Choose this operation when: you need to delete a dashboard from a specific group workspace.

### PowerBI 83 — Dashboards_AddDashboard

This creates a new dashboard in My workspace rather than deleting one from a group workspace.

Choose PowerBI 83 when: you need to add a new dashboard to My workspace.
Choose this operation when: you need to remove an existing dashboard from a group workspace.

### PowerBI 84 — Dashboards_DeleteDashboard

This deletes a dashboard from the caller's own My workspace rather than a specific named workspace (group).

Choose PowerBI 84 when: the dashboard to delete lives in your own personal My workspace.
Choose this operation when: the dashboard to delete lives in a specific team or shared workspace, identified by a group ID.

### PowerBI 85 — Dashboards_GetDashboard

This retrieves a single dashboard's details from My workspace rather than deleting one from a group workspace.

Choose PowerBI 85 when: you want to view a dashboard's details in My workspace.
Choose this operation when: you need to remove a dashboard from a group workspace.

### PowerBI 140 — Dashboards_GetDashboardsInGroup

This lists dashboards already in a specific group workspace rather than deleting one.

Choose PowerBI 140 when: you want to see the dashboards in that group workspace, for example to find the ID of one to remove.
Choose this operation when: you already know which dashboard to delete from that group workspace.

### PowerBI 141 — Dashboards_AddDashboardInGroup

This creates a new dashboard in a specific group workspace rather than deleting one.

Choose PowerBI 141 when: you need to add a new dashboard to that group workspace.
Choose this operation when: you need to remove an existing dashboard from that group workspace.

### PowerBI 143 — Dashboards_GetDashboardInGroup

This retrieves a single dashboard's details from a specific group workspace rather than deleting it.

Choose PowerBI 143 when: you want to view a dashboard's details before deciding what to do with it.
Choose this operation when: you're ready to permanently remove it from that group workspace.

### Fabric 182 — Items_ListDashboards

This lists dashboards on the Fabric plane by workspace ID rather than deleting a dashboard on the Power BI plane.

Choose Fabric 182 when: you want to see dashboards in a workspace through the Fabric item API.
Choose this operation when: you need to permanently delete a dashboard from a specific Power BI group workspace.
