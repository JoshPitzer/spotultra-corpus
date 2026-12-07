---
plane: PowerBI
spotultra_id: "275"
operation_id: Reports_GetReport
capability: reports/reports/get
method: GET
path: /v1.0/myorg/reports/{reportId}
host: api.powerbi.com
is_write: false
document: what-it-does
---

# PowerBI 275 — Reports_GetReport

## Operation

GET `/v1.0/myorg/reports/{reportId}` — PowerBI plane, `api.powerbi.com`.

## What it does

This operation returns the properties of exactly one report from the caller's own My Workspace, identified only by its `reportId` — there is no workspace or group identifier in the path, because the target is always the calling user's personal My Workspace. It is a targeted lookup against a report already known to exist there, using the classic Power BI REST API. Microsoft documents these fields as deprecated: `users` in the response (documented as empty and to be removed; use power-bi/53 (`Reports_GetReportUsersAsAdmin`) or power-bi/61 (`WorkspaceInfo_PostWorkspaceInfo`) instead); `subscriptions` in the response (documented as empty and to be removed; use power-bi/52 (`Reports_GetReportSubscriptionsAsAdmin`) instead); `subscriptions[].users` in the response (to be removed in an upcoming release; use power-bi/52 (`Reports_GetReportSubscriptionsAsAdmin`) or power-bi/18 (`Dashboards_GetDashboardSubscriptionsAsAdmin`) instead).

## What it returns or changes

This is a read-only operation; it changes no tenant state. On success (200 OK) it returns a `Report` object with fields such as `id`, `name`, `datasetId`, `webUrl`, `embedUrl`, `description`, and `reportType`, with the exact subset depending on caller permissions and available data.

## Who can call it and at what scope

The result is scoped to the caller's own My Workspace and to the single report identified by `reportId` within it; reports in named groups or in other users' workspaces are not reachable through this operation. The required scope is `Report.ReadWrite.All` or `Report.Read.All`. Unlike its group-scoped counterpart, the documentation for this operation does not carry a separate note about being callable by a service principal profile.

## Limitations

None stated.
