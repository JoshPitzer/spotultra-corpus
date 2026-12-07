---
plane: PowerBI
spotultra_id: "68"
operation_id: Apps_GetDashboard
capability: apps/installed-apps/get-dashboard
method: GET
path: /v1.0/myorg/apps/{appId}/dashboards/{dashboardId}
host: api.powerbi.com
is_write: false
document: what-it-does
---

# PowerBI 68 — Apps_GetDashboard

## Operation

GET `/v1.0/myorg/apps/{appId}/dashboards/{dashboardId}` — PowerBI plane, `api.powerbi.com`.

## What it does

Returns the details for one specific dashboard inside one specific installed Power BI app, identified by the app's id and the dashboard's id together. It's a single-item lookup: both ids must already be known. It does not return a list of dashboards, and it does not return the tiles on the dashboard. Microsoft documents these fields as deprecated: `users` in the response (documented as empty and to be removed; use power-bi/20 (`Dashboards_GetDashboardUsersAsAdmin`) or power-bi/61 (`WorkspaceInfo_PostWorkspaceInfo`) instead); `subscriptions` in the response (documented as empty and to be removed; use power-bi/52 (`Reports_GetReportSubscriptionsAsAdmin`) instead); `subscriptions[].users` in the response (to be removed in an upcoming release; use power-bi/52 (`Reports_GetReportSubscriptionsAsAdmin`) or power-bi/18 (`Dashboards_GetDashboardSubscriptionsAsAdmin`) instead).

## What it returns or changes

Returns a single `Dashboard` object with: `id`, `appId`, `displayName`, `isReadOnly`, `webUrl`, and `embedUrl`. The Microsoft documentation notes the `users` and `subscriptions` properties are currently returned empty and slated for removal. The two required path parameters are `appId` and `dashboardId`.

## Who can call it and at what scope

Caller-scoped: it returns the dashboard as visible to the calling user within an app they have access to, not a tenant-wide view. It requires the delegated `Dashboard.ReadWrite.All` or `Dashboard.Read.All` scope and is called by a signed-in user identity; the Microsoft documentation states service principal authentication isn't supported.

## Limitations

Service principal authentication isn't supported. The `users` and `subscriptions` fields are documented as empty and due for removal. No rate limit, pagination, or preview/beta flag is otherwise stated.
