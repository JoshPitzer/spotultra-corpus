---
plane: PowerBI
spotultra_id: "82"
operation_id: Dashboards_GetDashboards
capability: dashboards/dashboards/list
method: GET
path: /v1.0/myorg/dashboards
host: api.powerbi.com
is_write: false
document: use-cases
---

# PowerBI 82 — Dashboards_GetDashboards

## 1. Reviewing everything in your personal workspace

A user wants a quick inventory of every dashboard sitting in their own My workspace, including ones shared with them from elsewhere. This operation returns the full list in one call, with each dashboard's name, ID, and URLs.

## 2. Finding a dashboard's ID before acting on it

Someone remembers a dashboard by name but needs its ID to retrieve its details or delete it. Listing My workspace dashboards first surfaces the `id` field needed for the follow-up call.

## 3. Confirming a newly created dashboard appears

After creating a new empty dashboard in My workspace, a user wants to verify it now shows up alongside their existing dashboards. This operation lists the current set so the new entry can be confirmed by name.
