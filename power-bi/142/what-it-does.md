---
plane: PowerBI
spotultra_id: "142"
operation_id: Dashboards_DeleteDashboardInGroup
capability: dashboards/dashboards/delete
method: DELETE
path: /v1.0/myorg/groups/{groupId}/dashboards/{dashboardId}
host: api.powerbi.com
is_write: true
document: what-it-does
---

# PowerBI 142 — Dashboards_DeleteDashboardInGroup

## Operation

DELETE `/v1.0/myorg/groups/{groupId}/dashboards/{dashboardId}` — PowerBI plane, `api.powerbi.com`.

## What it does

This operation permanently removes one specific dashboard from a specific named workspace (a "group"), identified by both the workspace's `groupId` and the dashboard's `dashboardId`. It targets exactly one dashboard within exactly one workspace; it does not accept a name or a filter, and it does not touch dashboards in the caller's own My workspace or in any other group.

The documentation notes this call can be made by a service principal profile, relevant to multi-tenant Power BI Embedded solutions where an app needs to remove a dashboard from a specific customer's workspace.

## What it returns or changes

This is a write operation: it deletes the identified dashboard from the specified workspace. The inputs are the `groupId` and `dashboardId` path parameters. On success, the response is `200 OK` with no body — there is nothing returned to confirm beyond the successful status, and the deletion cannot be undone through the API.

## Who can call it and at what scope

The effect is scoped to a single dashboard within the specific workspace identified by `groupId` — it is not a tenant-wide operation and does not affect dashboards in the caller's own My workspace or other workspaces. The required delegated scope is `Dashboard.ReadWrite.All`, and this call can additionally be made by a service principal profile.

## Limitations

None stated.
