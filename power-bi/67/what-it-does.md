---
plane: PowerBI
spotultra_id: "67"
operation_id: Apps_GetDashboards
capability: apps/installed-apps/list-dashboards
method: GET
path: /v1.0/myorg/apps/{appId}/dashboards
host: api.powerbi.com
is_write: false
document: what-it-does
---

# PowerBI 67 — Apps_GetDashboards

## Operation

GET `/v1.0/myorg/apps/{appId}/dashboards` — PowerBI plane, `api.powerbi.com`.

## What it does

Returns the full list of dashboards contained inside one specific installed Power BI app, identified by its app id. Each entry describes one dashboard belonging to that app — its id, display name, whether it's read-only, and URLs for viewing or embedding it. It does not return the app's own metadata, and it does not return the tiles inside any of the dashboards. Microsoft documents these fields as deprecated: `value[].users` in the response (documented as empty and to be removed; use power-bi/20 (`Dashboards_GetDashboardUsersAsAdmin`) or power-bi/61 (`WorkspaceInfo_PostWorkspaceInfo`) instead); `value[].subscriptions` in the response (documented as empty and to be removed; use power-bi/52 (`Reports_GetReportSubscriptionsAsAdmin`) instead); `value[].subscriptions[].users` in the response (to be removed in an upcoming release; use power-bi/52 (`Reports_GetReportSubscriptionsAsAdmin`) or power-bi/18 (`Dashboards_GetDashboardSubscriptionsAsAdmin`) instead).

## What it returns or changes

Returns an OData-wrapped collection (`Dashboards`) whose `value` array holds `Dashboard` objects. Each dashboard carries: `id`, `appId` (the owning app), `displayName`, `isReadOnly`, `webUrl`, and `embedUrl`. The Microsoft documentation notes the `users` and `subscriptions` properties on a dashboard are currently returned empty and are slated for removal from the payload. The only input is the required path parameter `appId`.

## Who can call it and at what scope

Caller-scoped: it returns the dashboards inside an app as visible to the calling user, not a tenant-wide listing of every dashboard in every app. It requires the delegated `Dashboard.ReadWrite.All` or `Dashboard.Read.All` scope and is called by a signed-in user identity; the Microsoft documentation states service principal authentication isn't supported.

## Limitations

Service principal authentication isn't supported. The `users` and `subscriptions` fields on each dashboard are documented as empty and due for removal. No rate limit, pagination, or preview/beta flag is otherwise stated.
