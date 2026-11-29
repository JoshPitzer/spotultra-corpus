---
plane: PowerBI
spotultra_id: "140"
operation_id: Dashboards_GetDashboardsInGroup
capability: dashboards/dashboards/list
method: GET
path: /v1.0/myorg/groups/{groupId}/dashboards
host: api.powerbi.com
is_write: false
document: when-to-use
---

# PowerBI 140 — Dashboards_GetDashboardsInGroup

## Use this when

- You want to see every dashboard in a specific team or shared workspace, given its workspace ID.
- You're auditing what dashboards exist in a particular group workspace before making changes.
- You're building an app or service principal integration that needs to enumerate dashboards for a specific workspace on a tenant's behalf.
- You need a dashboard's ID from a specific group workspace before retrieving or deleting it there.
- You want to confirm a dashboard you just created in a group workspace now appears in that workspace's list.
