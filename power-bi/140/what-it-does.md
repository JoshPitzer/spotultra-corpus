---
plane: PowerBI
spotultra_id: "140"
operation_id: Dashboards_GetDashboardsInGroup
capability: dashboards/dashboards/list
method: GET
path: /v1.0/myorg/groups/{groupId}/dashboards
host: api.powerbi.com
is_write: false
document: what-it-does
---

# PowerBI 140 — Dashboards_GetDashboardsInGroup

## Operation

GET `/v1.0/myorg/groups/{groupId}/dashboards` — PowerBI plane, `api.powerbi.com`.

## What it does

This operation returns the list of Power BI dashboards that live in a specific named workspace (a "group"), identified by its `groupId`. Unlike the My-workspace listing, this call is aimed at a shared team workspace rather than the caller's own personal workspace. Microsoft documents these fields as deprecated: `value[].users` in the response (documented as empty and to be removed; use power-bi/20 (`Dashboards_GetDashboardUsersAsAdmin`) or power-bi/61 (`WorkspaceInfo_PostWorkspaceInfo`) instead); `value[].subscriptions` in the response (documented as empty and to be removed; use power-bi/52 (`Reports_GetReportSubscriptionsAsAdmin`) instead); `value[].subscriptions[].users` in the response (to be removed in an upcoming release; use power-bi/52 (`Reports_GetReportSubscriptionsAsAdmin`) or power-bi/18 (`Dashboards_GetDashboardSubscriptionsAsAdmin`) instead).

The documentation notes this call can be made by a service principal profile, which matters for multi-tenant Power BI Embedded solutions where an app, rather than a signed-in user, needs to enumerate a specific workspace's dashboards.

## What it returns or changes

This is a read-only operation; it changes nothing. The only input is the `groupId` path parameter identifying the workspace. The response is a `Dashboards` object — an OData-style wrapper with a `value` array of `Dashboard` objects. Each entry may include the dashboard's `id`, `displayName`, `webUrl`, `embedUrl`, whether it `isReadOnly`, and an `appId` if it belongs to an app.

## Who can call it and at what scope

Results are scoped to the specific workspace identified by `groupId`, not to the caller's own My workspace and not tenant-wide — only dashboards in that one named workspace are returned. The required delegated scope is `Dashboard.ReadWrite.All` or `Dashboard.Read.All`, and this call can additionally be made by a service principal profile.

## Limitations

None stated.
