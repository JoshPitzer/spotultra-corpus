---
plane: PowerBI
spotultra_id: "85"
operation_id: Dashboards_GetDashboard
capability: dashboards/dashboards/get
method: GET
path: /v1.0/myorg/dashboards/{dashboardId}
host: api.powerbi.com
is_write: false
document: disambiguation
---

# PowerBI 85 — Dashboards_GetDashboard

## Commonly confused with

### PowerBI 82 — Dashboards_GetDashboards

This lists all dashboards in My workspace rather than retrieving one specific dashboard.

Choose PowerBI 82 when: you don't yet know which dashboard you want and need to see the full list.
Choose this operation when: you already know the dashboard's ID and want just its details.

### PowerBI 83 — Dashboards_AddDashboard

This creates a new dashboard in My workspace rather than retrieving an existing one.

Choose PowerBI 83 when: you need to create a new dashboard.
Choose this operation when: you need details of a dashboard that already exists.

### PowerBI 84 — Dashboards_DeleteDashboard

This deletes a dashboard from My workspace by ID rather than retrieving its details.

Choose PowerBI 84 when: you're ready to permanently remove the dashboard.
Choose this operation when: you just want to view its current details.

### PowerBI 140 — Dashboards_GetDashboardsInGroup

This lists dashboards in a specific group workspace rather than retrieving a single one from My workspace.

Choose PowerBI 140 when: you want to see the dashboards in a specific team workspace.
Choose this operation when: you want one specific dashboard's details from My workspace.

### PowerBI 141 — Dashboards_AddDashboardInGroup

This creates a new dashboard in a specific group workspace rather than retrieving an existing one.

Choose PowerBI 141 when: you need to add a dashboard to a specific team workspace.
Choose this operation when: you need details of an existing dashboard in My workspace.

### PowerBI 142 — Dashboards_DeleteDashboardInGroup

This deletes a dashboard from a specific group workspace rather than retrieving its details.

Choose PowerBI 142 when: you need to remove a dashboard from a specific group workspace.
Choose this operation when: you just want to view a dashboard's details in My workspace.

### PowerBI 143 — Dashboards_GetDashboardInGroup

This retrieves a single dashboard from a specific named workspace (group) rather than the caller's own My workspace.

Choose PowerBI 143 when: the dashboard you want details for lives in a specific team or shared workspace, identified by a group ID.
Choose this operation when: the dashboard you want details for lives in your own personal My workspace.

### Fabric 182 — Items_ListDashboards

This lists dashboards on the Fabric plane by workspace ID rather than retrieving one specific dashboard on the Power BI plane.

Choose Fabric 182 when: you want to see dashboards in a workspace through the Fabric item API.
Choose this operation when: you want one specific dashboard's details from your Power BI My workspace.
