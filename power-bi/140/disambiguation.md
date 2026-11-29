---
plane: PowerBI
spotultra_id: "140"
operation_id: Dashboards_GetDashboardsInGroup
capability: dashboards/dashboards/list
method: GET
path: /v1.0/myorg/groups/{groupId}/dashboards
host: api.powerbi.com
is_write: false
document: disambiguation
---

# PowerBI 140 — Dashboards_GetDashboardsInGroup

## Commonly confused with

### PowerBI 82 — Dashboards_GetDashboards

This lists dashboards from the caller's own My workspace rather than a specific named workspace (group).

Choose PowerBI 82 when: you want the dashboards in your own personal My workspace.
Choose this operation when: the dashboards you want live in a specific team or shared workspace, identified by a group ID.

### PowerBI 83 — Dashboards_AddDashboard

This creates a new dashboard in My workspace rather than listing existing dashboards in a group.

Choose PowerBI 83 when: you need to create a dashboard in your own My workspace.
Choose this operation when: you need to see the dashboards already in a specific group workspace.

### PowerBI 84 — Dashboards_DeleteDashboard

This deletes a dashboard from My workspace by ID rather than listing dashboards in a group.

Choose PowerBI 84 when: you need to remove a specific dashboard from My workspace.
Choose this operation when: you need to see the dashboards in a specific group workspace.

### PowerBI 85 — Dashboards_GetDashboard

This retrieves a single dashboard from My workspace by ID rather than listing dashboards in a group.

Choose PowerBI 85 when: you want one dashboard's details from My workspace.
Choose this operation when: you want the full list of dashboards in a specific group workspace.

### PowerBI 141 — Dashboards_AddDashboardInGroup

This creates a new dashboard in a specific group workspace rather than listing existing dashboards there.

Choose PowerBI 141 when: you need to create a new dashboard in that group workspace.
Choose this operation when: you need to see the dashboards already in that group workspace.

### PowerBI 142 — Dashboards_DeleteDashboardInGroup

This deletes a dashboard from a specific group workspace by ID rather than listing them.

Choose PowerBI 142 when: you need to remove a specific dashboard from a group workspace.
Choose this operation when: you need to see all the dashboards in a group workspace.

### PowerBI 143 — Dashboards_GetDashboardInGroup

This retrieves a single dashboard from a specific group workspace by ID rather than the full list.

Choose PowerBI 143 when: you already know which dashboard you want in that group workspace and just need its details.
Choose this operation when: you need the complete set of dashboards in that group workspace.

### Fabric 182 — Items_ListDashboards

This is the same semantic list operation, but issued on the Fabric plane (`api.fabric.microsoft.com`) using Fabric's item model, pagination, and permission checks rather than the Power BI plane's group-scoped call.

Choose Fabric 182 when: you're working through the Fabric item API and want dashboards listed by workspace ID with Fabric-style pagination.
Choose this operation when: you want the Power BI group-workspace dashboard list through the classic Power BI REST API.
