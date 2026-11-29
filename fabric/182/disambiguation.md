---
plane: Fabric
spotultra_id: "182"
operation_id: Items_ListDashboards
capability: dashboards/dashboards/list
method: GET
path: /v1/workspaces/{workspaceId}/dashboards
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 182 — Items_ListDashboards

## Commonly confused with

### PowerBI 82 — Dashboards_GetDashboards

This is the same semantic list operation, but issued on the Power BI plane (`api.powerbi.com`) against the caller's own My workspace, using the classic Power BI REST API rather than the Fabric item model.

Choose PowerBI 82 when: you want the Power BI My-workspace dashboard list through the classic Power BI REST API.
Choose this operation when: you're working through the Fabric item API and want dashboards listed by workspace ID with Fabric-style pagination.

### PowerBI 83 — Dashboards_AddDashboard

This creates a new dashboard on the Power BI plane rather than listing existing dashboards on the Fabric plane.

Choose PowerBI 83 when: you need to create a new empty dashboard in a Power BI My workspace.
Choose this operation when: you need to see dashboards already in a Fabric workspace.

### PowerBI 84 — Dashboards_DeleteDashboard

This deletes a dashboard on the Power BI plane rather than listing existing dashboards on the Fabric plane.

Choose PowerBI 84 when: you need to permanently delete a dashboard from a Power BI My workspace.
Choose this operation when: you need to see dashboards already in a Fabric workspace.

### PowerBI 85 — Dashboards_GetDashboard

This retrieves a single dashboard's details on the Power BI plane rather than listing dashboards on the Fabric plane.

Choose PowerBI 85 when: you want one specific dashboard's details from a Power BI My workspace.
Choose this operation when: you want the full list of dashboards in a Fabric workspace.

### PowerBI 140 — Dashboards_GetDashboardsInGroup

This is the same semantic list operation, but issued on the Power BI plane (`api.powerbi.com`) against a specific named workspace (group), using the classic Power BI REST API rather than the Fabric item model.

Choose PowerBI 140 when: you want the Power BI group-workspace dashboard list through the classic Power BI REST API.
Choose this operation when: you're working through the Fabric item API and want dashboards listed by workspace ID with Fabric-style pagination.

### PowerBI 141 — Dashboards_AddDashboardInGroup

This creates a new dashboard in a group workspace on the Power BI plane rather than listing existing dashboards on the Fabric plane.

Choose PowerBI 141 when: you need to create a new empty dashboard in a specific Power BI group workspace.
Choose this operation when: you need to see dashboards already in a Fabric workspace.

### PowerBI 142 — Dashboards_DeleteDashboardInGroup

This deletes a dashboard from a group workspace on the Power BI plane rather than listing existing dashboards on the Fabric plane.

Choose PowerBI 142 when: you need to permanently delete a dashboard from a specific Power BI group workspace.
Choose this operation when: you need to see dashboards already in a Fabric workspace.

### PowerBI 143 — Dashboards_GetDashboardInGroup

This retrieves a single dashboard's details from a group workspace on the Power BI plane rather than listing dashboards on the Fabric plane.

Choose PowerBI 143 when: you want one specific dashboard's details from a specific Power BI group workspace.
Choose this operation when: you want the full list of dashboards in a Fabric workspace.
