---
plane: PowerBI
spotultra_id: "143"
operation_id: Dashboards_GetDashboardInGroup
capability: dashboards/dashboards/get
method: GET
path: /v1.0/myorg/groups/{groupId}/dashboards/{dashboardId}
host: api.powerbi.com
is_write: false
document: disambiguation
---

# PowerBI 143 — Dashboards_GetDashboardInGroup

## Commonly confused with

### PowerBI 82 — Dashboards_GetDashboards

This lists dashboards in My workspace rather than retrieving one specific dashboard from a group workspace.

Choose PowerBI 82 when: you want to see the dashboards in My workspace.
Choose this operation when: you want one specific dashboard's details from a group workspace.

### PowerBI 83 — Dashboards_AddDashboard

This creates a new dashboard in My workspace rather than retrieving an existing dashboard from a group workspace.

Choose PowerBI 83 when: you need to create a new dashboard in My workspace.
Choose this operation when: you need details of an existing dashboard in a group workspace.

### PowerBI 84 — Dashboards_DeleteDashboard

This deletes a dashboard from My workspace by ID rather than retrieving its details from a group workspace.

Choose PowerBI 84 when: you need to remove a dashboard from My workspace.
Choose this operation when: you just want to view a dashboard's details in a group workspace.

### PowerBI 85 — Dashboards_GetDashboard

This retrieves a single dashboard from the caller's own My workspace rather than a specific named workspace (group).

Choose PowerBI 85 when: the dashboard you want details for lives in your own personal My workspace.
Choose this operation when: the dashboard you want details for lives in a specific team or shared workspace, identified by a group ID.

### PowerBI 140 — Dashboards_GetDashboardsInGroup

This lists all dashboards in a specific group workspace rather than retrieving one specific dashboard.

Choose PowerBI 140 when: you don't yet know which dashboard you want and need to see the full list for that workspace.
Choose this operation when: you already know the dashboard's ID and want just its details.

### PowerBI 141 — Dashboards_AddDashboardInGroup

This creates a new dashboard in a specific group workspace rather than retrieving an existing one.

Choose PowerBI 141 when: you need to add a new dashboard to that group workspace.
Choose this operation when: you need details of an existing dashboard in that group workspace.

### PowerBI 142 — Dashboards_DeleteDashboardInGroup

This deletes a dashboard from a specific group workspace rather than retrieving its details.

Choose PowerBI 142 when: you're ready to permanently remove the dashboard from that group workspace.
Choose this operation when: you just want to view its current details.

### Fabric 182 — Items_ListDashboards

This lists dashboards on the Fabric plane by workspace ID rather than retrieving one specific dashboard on the Power BI plane.

Choose Fabric 182 when: you want to see dashboards in a workspace through the Fabric item API.
Choose this operation when: you want one specific dashboard's details from a specific Power BI group workspace.
