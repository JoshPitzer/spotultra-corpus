---
plane: PowerBI
spotultra_id: "273"
operation_id: Reports_GetReports
capability: reports/reports/list
method: GET
path: /v1.0/myorg/reports
host: api.powerbi.com
is_write: false
document: what-it-does
---

# PowerBI 273 — Reports_GetReports

## Operation

GET `/v1.0/myorg/reports` — PowerBI plane, `api.powerbi.com`.

## What it does

This operation returns a list of the reports found in the caller's own My Workspace, using the classic Power BI REST API. Unlike the group-scoped listing, it takes no workspace identifier at all — the workspace is always the calling user's personal My Workspace. Microsoft documents these fields as deprecated: `value[].users` in the response (documented as empty and to be removed; use power-bi/53 (`Reports_GetReportUsersAsAdmin`) or power-bi/61 (`WorkspaceInfo_PostWorkspaceInfo`) instead); `value[].subscriptions` in the response (documented as empty and to be removed; use power-bi/52 (`Reports_GetReportSubscriptionsAsAdmin`) instead); `value[].subscriptions[].users` in the response (to be removed in an upcoming release; use power-bi/52 (`Reports_GetReportSubscriptionsAsAdmin`) or power-bi/18 (`Dashboards_GetDashboardSubscriptionsAsAdmin`) instead).

The listing also includes reports that have been shared with the caller and reports that come from apps shared with the caller, in addition to reports the caller owns directly in My Workspace. As with the group-scoped listing, paginated (RDL) reports do not carry a `datasetId` value in the response since they have no associated dataset. Reports that reside in workspaces shared with the caller (rather than My Workspace, shared reports, or shared apps) are not returned here; retrieving those requires the group-scoped listing operation instead.

## What it returns or changes

This is a read-only operation; it changes no tenant state. On success (200 OK) it returns a `Reports` object: an OData-wrapped `value` array of `Report` items, each carrying fields such as `id`, `name`, `datasetId`, `webUrl`, `embedUrl`, `description`, and `reportType`, with the exact subset depending on caller permissions and available data.

## Who can call it and at what scope

Results are scoped to the caller's own identity: their personal My Workspace, plus reports and apps shared directly with them. It is not scoped to any named group or to the tenant as a whole. The required scope is `Report.ReadWrite.All` or `Report.Read.All`. The documentation for this operation does not state a separate service-principal-profile permissions note, unlike its group-scoped counterpart.

## Limitations

None stated beyond the note that paginated reports (RDL) do not carry a `datasetId` value in the response, since they have no associated dataset.
