---
plane: PowerBI
spotultra_id: "143"
operation_id: Dashboards_GetDashboardInGroup
capability: dashboards/dashboards/get
method: GET
path: /v1.0/myorg/groups/{groupId}/dashboards/{dashboardId}
host: api.powerbi.com
is_write: false
document: when-to-use
---

# PowerBI 143 — Dashboards_GetDashboardInGroup

## Use this when

- You already know a specific dashboard's ID within a specific team or shared workspace and want its current details.
- You want to confirm a dashboard's `displayName`, `webUrl`, or `embedUrl` in a group workspace before embedding or linking to it.
- You need to check whether a specific dashboard in a group workspace is marked read-only.
- You're building a multi-tenant embedded solution, calling as a service principal profile, that needs one dashboard's details from a specific customer's workspace.
