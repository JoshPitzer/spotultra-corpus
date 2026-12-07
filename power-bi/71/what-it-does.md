---
plane: PowerBI
spotultra_id: "71"
operation_id: Apps_GetReports
capability: apps/installed-apps/list-reports
method: GET
path: /v1.0/myorg/apps/{appId}/reports
host: api.powerbi.com
is_write: false
document: what-it-does
---

# PowerBI 71 — Apps_GetReports

## Operation

GET `/v1.0/myorg/apps/{appId}/reports` — PowerBI plane, `api.powerbi.com`.

## What it does

Returns the full list of reports contained inside one specific installed Power BI app, identified by its app id. Each entry describes one report belonging to that app — its id, name, dataset, and URLs for viewing or embedding it. The Microsoft documentation notes report names published through an app start with the prefix `[App]`. It does not return the app's own metadata, and it does not return the dashboards inside the app. Microsoft documents these fields as deprecated: `value[].users` in the response (documented as empty and to be removed; use power-bi/53 (`Reports_GetReportUsersAsAdmin`) or power-bi/61 (`WorkspaceInfo_PostWorkspaceInfo`) instead); `value[].subscriptions` in the response (documented as empty and to be removed; use power-bi/52 (`Reports_GetReportSubscriptionsAsAdmin`) instead); `value[].subscriptions[].users` in the response (to be removed in an upcoming release; use power-bi/52 (`Reports_GetReportSubscriptionsAsAdmin`) or power-bi/18 (`Dashboards_GetDashboardSubscriptionsAsAdmin`) instead).

## What it returns or changes

Returns an OData-wrapped collection (`Reports`) whose `value` array holds `Report` objects. Each report carries: `id`, `appId`, `datasetId`, `name`, `description`, `webUrl`, `embedUrl`, `reportType` (`PaginatedReport` or `PowerBIReport`), `originalReportId` (the report's id in its source workspace, if the workspace was published as this app), `isOwnedByMe`, and `format`. The only input is the required path parameter `appId`.

## Who can call it and at what scope

Caller-scoped: it returns reports from an app as visible to the calling user, not a tenant-wide listing of every report in every app. It requires the delegated `Report.ReadWrite.All` or `Report.Read.All` scope and is called by a signed-in user identity; the Microsoft documentation states service principal authentication isn't supported.

## Limitations

Service principal authentication isn't supported. The `users` and `subscriptions` fields on each report are documented as empty and due for removal. No rate limit, pagination, or preview/beta flag is otherwise stated.
