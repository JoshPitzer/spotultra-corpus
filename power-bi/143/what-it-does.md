---
plane: PowerBI
spotultra_id: "143"
operation_id: Dashboards_GetDashboardInGroup
capability: dashboards/dashboards/get
method: GET
path: /v1.0/myorg/groups/{groupId}/dashboards/{dashboardId}
host: api.powerbi.com
is_write: false
document: what-it-does
---

# PowerBI 143 — Dashboards_GetDashboardInGroup

## Operation

GET `/v1.0/myorg/groups/{groupId}/dashboards/{dashboardId}` — PowerBI plane, `api.powerbi.com`.

## What it does

This operation retrieves the details of one specific dashboard from a specific named workspace (a "group"), identified by both the workspace's `groupId` and the dashboard's `dashboardId`. Rather than returning a whole workspace's dashboard set, it targets exactly one dashboard within exactly one workspace. Microsoft documents these fields as deprecated: `users` in the response (documented as empty and to be removed; use power-bi/20 (`Dashboards_GetDashboardUsersAsAdmin`) or power-bi/61 (`WorkspaceInfo_PostWorkspaceInfo`) instead); `subscriptions` in the response (documented as empty and to be removed; use power-bi/52 (`Reports_GetReportSubscriptionsAsAdmin`) instead); `subscriptions[].users` in the response (to be removed in an upcoming release; use power-bi/52 (`Reports_GetReportSubscriptionsAsAdmin`) or power-bi/18 (`Dashboards_GetDashboardSubscriptionsAsAdmin`) instead).

The documentation notes this call can be made by a service principal profile, relevant to multi-tenant Power BI Embedded solutions where an app needs to read a dashboard's details from a specific customer's workspace.

## What it returns or changes

This is a read-only operation; it changes nothing. The inputs are the `groupId` and `dashboardId` path parameters. The response is a single `Dashboard` object that may include the dashboard's `id`, `displayName`, `webUrl`, `embedUrl`, whether it `isReadOnly`, and an `appId` if it belongs to an app.

## Who can call it and at what scope

Results are scoped to a single dashboard within the specific workspace identified by `groupId` — not the caller's own My workspace and not tenant-wide. The required delegated scope is `Dashboard.ReadWrite.All` or `Dashboard.Read.All`, and this call can additionally be made by a service principal profile.

## Limitations

None stated.
