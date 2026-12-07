---
plane: PowerBI
spotultra_id: "83"
operation_id: Dashboards_AddDashboard
capability: dashboards/dashboards/create
method: POST
path: /v1.0/myorg/dashboards
host: api.powerbi.com
is_write: true
document: what-it-does
---

# PowerBI 83 — Dashboards_AddDashboard

## Operation

POST `/v1.0/myorg/dashboards` — PowerBI plane, `api.powerbi.com`.

## What it does

This operation creates a brand-new, empty dashboard in the caller's own **My workspace**. The caller supplies only a name; the dashboard is created with no tiles or content — those get pinned onto it afterward through separate operations. Microsoft documents these fields as deprecated: `users` in the response (documented as empty and to be removed; use power-bi/20 (`Dashboards_GetDashboardUsersAsAdmin`) or power-bi/61 (`WorkspaceInfo_PostWorkspaceInfo`) instead); `subscriptions` in the response (documented as empty and to be removed; use power-bi/52 (`Reports_GetReportSubscriptionsAsAdmin`) instead); `subscriptions[].users` in the response (to be removed in an upcoming release; use power-bi/52 (`Reports_GetReportSubscriptionsAsAdmin`) or power-bi/18 (`Dashboards_GetDashboardSubscriptionsAsAdmin`) instead).

Because the dashboard lands in My workspace, it is a personal artifact belonging to the calling user, not a shared team asset. To create a dashboard inside a specific team or shared workspace instead, the corresponding in-group create operation is used.

## What it returns or changes

This is a write operation: it adds a new dashboard to the caller's My workspace. The request body is an `AddDashboardRequest` object with a required `name` field naming the new dashboard. On success, the response is the newly created `Dashboard` object, which may include its `id`, `displayName`, `webUrl`, `embedUrl`, and `isReadOnly` status — the `id` in particular is what later calls use to reference this dashboard.

## Who can call it and at what scope

The effect is scoped to the caller's own My workspace — the new dashboard is created there, not tenant-wide and not in any other user's workspace. The required delegated scope is `Content.Create`.

## Limitations

None stated.
