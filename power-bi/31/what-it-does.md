---
plane: PowerBI
spotultra_id: "31"
operation_id: Dashboards_GetDashboardsInGroupAsAdmin
capability: tenant-inventory-audit/admin-group-contents/dashboards
method: GET
path: /v1.0/myorg/admin/groups/{groupId}/dashboards
host: api.powerbi.com
is_write: false
document: what-it-does
---

# PowerBI 31 — Dashboards_GetDashboardsInGroupAsAdmin

## Operation

GET `/v1.0/myorg/admin/groups/{groupId}/dashboards` — PowerBI plane, `api.powerbi.com`.

## What it does

This operation returns the list of dashboards that exist inside one specific workspace, identified by its workspace (group) ID. It is a Power BI admin API: it is called by a tenant-level administrator (or a service principal acting in that capacity) to inspect a workspace's dashboards without needing to be a member of that workspace. Microsoft documents these fields as deprecated: `value[].users` in the response (documented as empty and to be removed; use power-bi/20 (`Dashboards_GetDashboardUsersAsAdmin`) or power-bi/61 (`WorkspaceInfo_PostWorkspaceInfo`) instead); `value[].subscriptions` in the response (documented as empty and to be removed; use power-bi/52 (`Reports_GetReportSubscriptionsAsAdmin`) instead); `value[].subscriptions[].users` in the response (to be removed in an upcoming release; use power-bi/52 (`Reports_GetReportSubscriptionsAsAdmin`) or power-bi/18 (`Dashboards_GetDashboardSubscriptionsAsAdmin`) instead).

The call accepts the target workspace ID as a required path parameter, plus optional OData query parameters — `$filter`, `$top`, and `$skip` — to narrow the returned set, limit the number of results, or page through them.

Each dashboard entry in the response carries identifying and navigation details (dashboard ID, display name, read-only flag, app ID if the dashboard belongs to an app, web URL, embed URL, and the workspace ID) along with the tiles that make up the dashboard.

## What it returns or changes

The response is an OData-wrapped collection (`AdminDashboards`) whose `value` array holds one `AdminDashboard` entry per dashboard in the workspace. Each entry can include the dashboard's `id`, `displayName`, `isReadOnly` flag, `appId`, `webUrl`, `embedUrl`, `workspaceId`, and its `tiles` (each tile carrying `id`, `title`, `reportId`, `datasetId`, `rowSpan`, `colSpan`, `embedUrl`, `embedData`). The `$filter` parameter narrows results by an OData condition, `$top` caps the number of dashboards returned, and `$skip` skips a number of results for paging. This is a read-only call: it changes no tenant state.

## Who can call it and at what scope

This is a PowerBI tenant-admin operation, called under `/admin/`. Results are scoped to the single workspace named by `groupId`, but the caller's authority to read that workspace is tenant-wide: the caller must be a Fabric administrator, or authenticate as a service principal, rather than needing membership or a role in the workspace itself. Delegated permissions are supported. A delegated admin access token must carry the `Tenant.Read.All` or `Tenant.ReadWrite.All` scope; a service principal must not carry any admin-consent-required Power BI permission in the Azure portal.

## Limitations

Maximum 200 requests per hour.
