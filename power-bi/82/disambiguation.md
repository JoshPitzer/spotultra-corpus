---
plane: PowerBI
spotultra_id: "82"
operation_id: Dashboards_GetDashboards
capability: dashboards/dashboards/list
method: GET
path: /v1.0/myorg/dashboards
host: api.powerbi.com
is_write: false
document: disambiguation
---

# PowerBI 82 — Dashboards_GetDashboards

## Commonly confused with

### PowerBI 83 — Dashboards_AddDashboard

This creates a new empty dashboard in My workspace rather than listing existing ones.

Choose PowerBI 83 when: you need to create a brand-new dashboard.
Choose this operation when: you need to see the dashboards that already exist in My workspace.

### PowerBI 84 — Dashboards_DeleteDashboard

This deletes one specific dashboard from My workspace by ID rather than listing them.

Choose PowerBI 84 when: you need to remove a specific dashboard you already have the ID for.
Choose this operation when: you need to see all your dashboards, for example to find that ID.

### PowerBI 85 — Dashboards_GetDashboard

This retrieves a single dashboard from My workspace by ID rather than the full list.

Choose PowerBI 85 when: you already know which dashboard you want and just need its details.
Choose this operation when: you need the complete set of dashboards in My workspace.

### PowerBI 140 — Dashboards_GetDashboardsInGroup

This lists dashboards from a specific named workspace (group) rather than the caller's own My workspace.

Choose PowerBI 140 when: the dashboards you want to see live in a specific team or shared workspace, identified by a group ID.
Choose this operation when: you want the dashboards in your own personal My workspace.

### PowerBI 141 — Dashboards_AddDashboardInGroup

This creates a new dashboard in a specific group workspace rather than listing existing dashboards anywhere.

Choose PowerBI 141 when: you need to create a dashboard inside a specific team workspace.
Choose this operation when: you need to see the dashboards already in My workspace.

### PowerBI 142 — Dashboards_DeleteDashboardInGroup

This deletes a dashboard from a specific group workspace by ID rather than listing them.

Choose PowerBI 142 when: you need to remove a dashboard that lives in a specific group workspace.
Choose this operation when: you need to see the dashboards in My workspace.

### PowerBI 143 — Dashboards_GetDashboardInGroup

This retrieves a single dashboard from a specific group workspace by ID rather than listing the My-workspace set.

Choose PowerBI 143 when: you need one dashboard's details from a specific group workspace.
Choose this operation when: you need the full list of dashboards in My workspace.

### Fabric 182 — Items_ListDashboards

This is the same semantic list operation, but issued on the Fabric plane (`api.fabric.microsoft.com`) against a workspace ID, using Fabric's item model, pagination, and permission checks rather than the Power BI plane's My-workspace call.

Choose Fabric 182 when: you're working through the Fabric item API and want dashboards listed by workspace ID with Fabric-style pagination.
Choose this operation when: you want the Power BI My-workspace dashboard list through the classic Power BI REST API.
