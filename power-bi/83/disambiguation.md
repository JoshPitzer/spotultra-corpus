---
plane: PowerBI
spotultra_id: "83"
operation_id: Dashboards_AddDashboard
capability: dashboards/dashboards/create
method: POST
path: /v1.0/myorg/dashboards
host: api.powerbi.com
is_write: true
document: disambiguation
---

# PowerBI 83 — Dashboards_AddDashboard

## Commonly confused with

### PowerBI 82 — Dashboards_GetDashboards

This lists the dashboards that already exist in My workspace rather than creating a new one.

Choose PowerBI 82 when: you want to see the dashboards you already have.
Choose this operation when: you need to create a brand-new dashboard.

### PowerBI 84 — Dashboards_DeleteDashboard

This deletes an existing dashboard from My workspace by ID rather than creating one.

Choose PowerBI 84 when: you need to remove a dashboard you no longer want.
Choose this operation when: you need to add a new dashboard.

### PowerBI 85 — Dashboards_GetDashboard

This retrieves details of a single existing dashboard by ID rather than creating a new one.

Choose PowerBI 85 when: you need details of a dashboard that already exists.
Choose this operation when: you need to create a new dashboard.

### PowerBI 140 — Dashboards_GetDashboardsInGroup

This lists dashboards already in a specific group workspace rather than creating one anywhere.

Choose PowerBI 140 when: you want to see the dashboards in a specific team workspace.
Choose this operation when: you need to create a new dashboard in My workspace.

### PowerBI 141 — Dashboards_AddDashboardInGroup

This creates a new dashboard in a specific named workspace (group) rather than the caller's own My workspace.

Choose PowerBI 141 when: the new dashboard should belong to a specific team or shared workspace, identified by a group ID.
Choose this operation when: the new dashboard should belong to your own personal My workspace.

### PowerBI 142 — Dashboards_DeleteDashboardInGroup

This deletes a dashboard from a specific group workspace by ID rather than creating one.

Choose PowerBI 142 when: you need to remove a dashboard from a specific group workspace.
Choose this operation when: you need to add a new dashboard to My workspace.

### PowerBI 143 — Dashboards_GetDashboardInGroup

This retrieves a single dashboard's details from a specific group workspace rather than creating one.

Choose PowerBI 143 when: you need details of a dashboard already in a specific group workspace.
Choose this operation when: you need to create a new dashboard in My workspace.

### Fabric 182 — Items_ListDashboards

This lists existing dashboards on the Fabric plane by workspace ID rather than creating a new dashboard on the Power BI plane.

Choose Fabric 182 when: you want to see dashboards already in a workspace through the Fabric item API.
Choose this operation when: you need to create a new empty dashboard in your Power BI My workspace.
