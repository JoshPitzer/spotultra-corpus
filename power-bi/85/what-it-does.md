---
plane: PowerBI
spotultra_id: "85"
operation_id: Dashboards_GetDashboard
capability: dashboards/dashboards/get
method: GET
path: /v1.0/myorg/dashboards/{dashboardId}
host: api.powerbi.com
is_write: false
document: what-it-does
---

# PowerBI 85 — Dashboards_GetDashboard

## Operation

GET `/v1.0/myorg/dashboards/{dashboardId}` — PowerBI plane, `api.powerbi.com`.

## What it does

This operation retrieves the details of one specific dashboard from the caller's own **My workspace**, identified by its `dashboardId`. Rather than returning the whole set of dashboards, it targets exactly one, given its ID. Microsoft documents these fields as deprecated: `users` in the response (documented as empty and to be removed; use power-bi/20 (`Dashboards_GetDashboardUsersAsAdmin`) or power-bi/61 (`WorkspaceInfo_PostWorkspaceInfo`) instead); `subscriptions` in the response (documented as empty and to be removed; use power-bi/52 (`Reports_GetReportSubscriptionsAsAdmin`) instead); `subscriptions[].users` in the response (to be removed in an upcoming release; use power-bi/52 (`Reports_GetReportSubscriptionsAsAdmin`) or power-bi/18 (`Dashboards_GetDashboardSubscriptionsAsAdmin`) instead).

To retrieve a dashboard that lives in a specific team or shared workspace instead, the corresponding in-group get operation is used.

## What it returns or changes

This is a read-only operation; it changes nothing. The only input is the `dashboardId` path parameter. The response is a single `Dashboard` object that may include the dashboard's `id`, `displayName`, `webUrl`, `embedUrl`, whether it `isReadOnly`, and an `appId` if it belongs to an app — the exact subset returned depends on the API called, caller permissions, and data availability.

## Who can call it and at what scope

Results are caller-scoped: the operation returns details for one dashboard in the calling user's own My workspace, never a dashboard in another user's workspace outside that scope. The required delegated scope is `Dashboard.ReadWrite.All` or `Dashboard.Read.All`.

## Limitations

None stated.
