---
plane: PowerBI
spotultra_id: "82"
operation_id: Dashboards_GetDashboards
capability: dashboards/dashboards/list
method: GET
path: /v1.0/myorg/dashboards
host: api.powerbi.com
is_write: false
document: what-it-does
---

# PowerBI 82 — Dashboards_GetDashboards

## Operation

GET `/v1.0/myorg/dashboards` — PowerBI plane, `api.powerbi.com`.

## What it does

This operation returns the list of Power BI dashboards that live in the caller's own **My workspace**. It is a straightforward inventory read: no dashboard ID or workspace ID is passed in, and the response is the full set of dashboards visible to the caller in that personal workspace. Microsoft documents these fields as deprecated: `value[].users` in the response (documented as empty and to be removed; use power-bi/20 (`Dashboards_GetDashboardUsersAsAdmin`) or power-bi/61 (`WorkspaceInfo_PostWorkspaceInfo`) instead); `value[].subscriptions` in the response (documented as empty and to be removed; use power-bi/52 (`Reports_GetReportSubscriptionsAsAdmin`) instead); `value[].subscriptions[].users` in the response (to be removed in an upcoming release; use power-bi/52 (`Reports_GetReportSubscriptionsAsAdmin`) or power-bi/18 (`Dashboards_GetDashboardSubscriptionsAsAdmin`) instead).

Beyond dashboards the caller owns directly, the response also includes dashboards that have been shared with the caller and dashboards that come from shared apps the caller has installed. Dashboards that reside in a team or shared workspace (a "group") are not part of this call's territory — those are reached through the corresponding in-group listing operation instead.

## What it returns or changes

This is a read-only operation; it changes nothing. The response is a `Dashboards` object — an OData-style wrapper with a `value` array of `Dashboard` objects. Each dashboard entry may include the dashboard `id`, `displayName`, `webUrl`, `embedUrl`, whether it `isReadOnly`, and an `appId` if the dashboard belongs to an app. The exact subset of fields present depends on the API called, the caller's permissions, and what data is available. The call takes no parameters.

## Who can call it and at what scope

Results are caller-scoped: the operation returns only the dashboards visible in the calling user's own My workspace (owned, shared-with-them, or delivered through a shared app), never a tenant-wide or another user's set of dashboards. The required delegated scope is `Dashboard.ReadWrite.All` or `Dashboard.Read.All`.

## Limitations

None stated.
