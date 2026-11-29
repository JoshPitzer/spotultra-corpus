---
plane: PowerBI
spotultra_id: "140"
operation_id: Dashboards_GetDashboardsInGroup
capability: dashboards/dashboards/list
method: GET
path: /v1.0/myorg/groups/{groupId}/dashboards
host: api.powerbi.com
is_write: false
document: use-cases
---

# PowerBI 140 — Dashboards_GetDashboardsInGroup

## 1. Auditing a team workspace's dashboards

A workspace admin wants to see every dashboard that exists in a specific shared team workspace before a cleanup pass. This operation returns the full list of dashboards for that workspace ID.

## 2. Finding a dashboard's ID in a shared workspace

Someone remembers a dashboard by name in a group workspace but needs its ID for a follow-up call. Listing that workspace's dashboards surfaces the `id` field needed next.

## 3. Enumerating dashboards for an embedded app

A service principal profile powering a multi-tenant embedded solution needs to enumerate the dashboards available in a specific customer's workspace. This operation returns that workspace's dashboard list on the app's behalf.
