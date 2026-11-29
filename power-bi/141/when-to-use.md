---
plane: PowerBI
spotultra_id: "141"
operation_id: Dashboards_AddDashboardInGroup
capability: dashboards/dashboards/create
method: POST
path: /v1.0/myorg/groups/{groupId}/dashboards
host: api.powerbi.com
is_write: true
document: when-to-use
---

# PowerBI 141 — Dashboards_AddDashboardInGroup

## Use this when

- You want to create a new empty dashboard inside a specific team or shared workspace, given its workspace ID.
- You're setting up a shared dashboard shell for a team, ready for tiles to be pinned onto it afterward.
- You need a fresh, named dashboard provisioned in a workspace other than your own My workspace.
- You're building a multi-tenant embedded solution, calling as a service principal profile, that needs to create a dashboard in a customer's workspace.
