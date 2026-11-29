---
plane: PowerBI
spotultra_id: "141"
operation_id: Dashboards_AddDashboardInGroup
capability: dashboards/dashboards/create
method: POST
path: /v1.0/myorg/groups/{groupId}/dashboards
host: api.powerbi.com
is_write: true
document: disambiguation
---

# PowerBI 141 — Dashboards_AddDashboardInGroup

## Commonly confused with

### PowerBI 82 — Dashboards_GetDashboards

This lists dashboards already in My workspace rather than creating one in a group workspace.

Choose PowerBI 82 when: you want to see the dashboards already in My workspace.
Choose this operation when: you need to create a new dashboard in a specific group workspace.

### PowerBI 83 — Dashboards_AddDashboard

This creates a new dashboard in the caller's own My workspace rather than a specific named workspace (group).

Choose PowerBI 83 when: the new dashboard should belong to your own personal My workspace.
Choose this operation when: the new dashboard should belong to a specific team or shared workspace, identified by a group ID.

### PowerBI 84 — Dashboards_DeleteDashboard

This deletes a dashboard from My workspace by ID rather than creating one in a group workspace.

Choose PowerBI 84 when: you need to remove an existing dashboard from My workspace.
Choose this operation when: you need to add a new dashboard to a specific group workspace.

### PowerBI 85 — Dashboards_GetDashboard

This retrieves a single dashboard's details from My workspace rather than creating one in a group workspace.

Choose PowerBI 85 when: you need details of an existing dashboard in My workspace.
Choose this operation when: you need to create a new dashboard in a specific group workspace.

### PowerBI 140 — Dashboards_GetDashboardsInGroup

This lists dashboards already in a specific group workspace rather than creating one.

Choose PowerBI 140 when: you want to see the dashboards already in that group workspace.
Choose this operation when: you need to create a new dashboard in that group workspace.

### PowerBI 142 — Dashboards_DeleteDashboardInGroup

This deletes a dashboard from a specific group workspace by ID rather than creating one.

Choose PowerBI 142 when: you need to remove an existing dashboard from a group workspace.
Choose this operation when: you need to add a new dashboard to a group workspace.

### PowerBI 143 — Dashboards_GetDashboardInGroup

This retrieves a single dashboard's details from a specific group workspace rather than creating one.

Choose PowerBI 143 when: you need details of an existing dashboard in a group workspace.
Choose this operation when: you need to create a new dashboard in that group workspace.

### Fabric 182 — Items_ListDashboards

This lists existing dashboards on the Fabric plane by workspace ID rather than creating a new dashboard on the Power BI plane.

Choose Fabric 182 when: you want to see dashboards already in a workspace through the Fabric item API.
Choose this operation when: you need to create a new empty dashboard in a specific Power BI group workspace.
