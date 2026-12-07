---
plane: PowerBI
spotultra_id: "141"
operation_id: Dashboards_AddDashboardInGroup
capability: dashboards/dashboards/create
method: POST
path: /v1.0/myorg/groups/{groupId}/dashboards
host: api.powerbi.com
is_write: true
document: what-it-does
---

# PowerBI 141 — Dashboards_AddDashboardInGroup

## Operation

POST `/v1.0/myorg/groups/{groupId}/dashboards` — PowerBI plane, `api.powerbi.com`.

## What it does

This operation creates a brand-new, empty dashboard inside a specific named workspace (a "group"), identified by its `groupId`. The caller supplies only a name and the target workspace's ID; the dashboard is created with no tiles or content, which get pinned onto it afterward through separate operations. Microsoft documents these fields as deprecated: `users` in the response (documented as empty and to be removed; use power-bi/20 (`Dashboards_GetDashboardUsersAsAdmin`) or power-bi/61 (`WorkspaceInfo_PostWorkspaceInfo`) instead); `subscriptions` in the response (documented as empty and to be removed; use power-bi/52 (`Reports_GetReportSubscriptionsAsAdmin`) instead); `subscriptions[].users` in the response (to be removed in an upcoming release; use power-bi/52 (`Reports_GetReportSubscriptionsAsAdmin`) or power-bi/18 (`Dashboards_GetDashboardSubscriptionsAsAdmin`) instead).

Because the dashboard is created in a specific group workspace rather than My workspace, it becomes a shared team asset visible to others with access to that workspace. The documentation notes this call can be made by a service principal profile, relevant to multi-tenant Power BI Embedded solutions.

## What it returns or changes

This is a write operation: it adds a new dashboard to the workspace identified by `groupId`. The request body is an `AddDashboardRequest` object with a required `name` field naming the new dashboard. On success, the response is the newly created `Dashboard` object, which may include its `id`, `displayName`, `webUrl`, `embedUrl`, and `isReadOnly` status.

## Who can call it and at what scope

The effect is scoped to the specific workspace identified by `groupId` — the new dashboard is created there, not in the caller's own My workspace and not tenant-wide. The required delegated scope is `Content.Create`, and this call can additionally be made by a service principal profile.

## Limitations

None stated.
