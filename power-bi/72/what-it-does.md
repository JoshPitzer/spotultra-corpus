---
plane: PowerBI
spotultra_id: "72"
operation_id: Apps_GetReport
capability: apps/installed-apps/get-report
method: GET
path: /v1.0/myorg/apps/{appId}/reports/{reportId}
host: api.powerbi.com
is_write: false
document: what-it-does
---

# PowerBI 72 — Apps_GetReport

## Operation

GET `/v1.0/myorg/apps/{appId}/reports/{reportId}` — PowerBI plane, `api.powerbi.com`.

## What it does

Returns the details for one specific report inside one specific installed Power BI app, identified by the app's id and the report's id together. It's a single-item lookup: both ids must already be known. It does not return a list of reports, and it does not return the app's own metadata. Microsoft documents these fields as deprecated: `users` in the response (documented as empty and to be removed; use power-bi/53 (`Reports_GetReportUsersAsAdmin`) or power-bi/61 (`WorkspaceInfo_PostWorkspaceInfo`) instead); `subscriptions` in the response (documented as empty and to be removed; use power-bi/52 (`Reports_GetReportSubscriptionsAsAdmin`) instead); `subscriptions[].users` in the response (to be removed in an upcoming release; use power-bi/52 (`Reports_GetReportSubscriptionsAsAdmin`) or power-bi/18 (`Dashboards_GetDashboardSubscriptionsAsAdmin`) instead).

## What it returns or changes

Returns a single `Report` object with: `id`, `appId`, `datasetId`, `name`, `description`, `webUrl`, `embedUrl`, `reportType` (`PaginatedReport` or `PowerBIReport`), `originalReportId`, `isOwnedByMe`, and `format`. The two required path parameters are `appId` and `reportId`.

## Who can call it and at what scope

Caller-scoped: it returns the report as visible to the calling user within an app they have access to, not a tenant-wide view. It requires the delegated `Report.ReadWrite.All` or `Report.Read.All` scope and is called by a signed-in user identity; the Microsoft documentation states service principal authentication isn't supported.

## Limitations

Service principal authentication isn't supported. No rate limit, pagination, or preview/beta flag is stated in either source.
