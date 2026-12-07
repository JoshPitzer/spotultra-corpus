---
plane: PowerBI
spotultra_id: "51"
operation_id: Reports_GetReportsAsAdmin
capability: tenant-inventory-audit/admin-reports/list
method: GET
path: /v1.0/myorg/admin/reports
host: api.powerbi.com
is_write: false
document: what-it-does
---

# PowerBI 51 — Reports_GetReportsAsAdmin

## Operation

GET `/v1.0/myorg/admin/reports` — PowerBI plane, `api.powerbi.com`.

## What it does

This operation returns the list of reports for the entire organization — every report across every workspace in the tenant, not scoped to any single workspace. It is a Power BI admin API: it is called by a tenant-level administrator (or a service principal acting in that capacity) to inventory reports tenant-wide in one call. Microsoft documents these fields as deprecated: `value[].users` in the response (documented as empty and to be removed; use power-bi/53 (`Reports_GetReportUsersAsAdmin`) or power-bi/61 (`WorkspaceInfo_PostWorkspaceInfo`) instead); `value[].subscriptions` in the response (documented as empty and to be removed; use power-bi/52 (`Reports_GetReportSubscriptionsAsAdmin`) instead); `value[].subscriptions[].users` in the response (to be removed in an upcoming release; use power-bi/52 (`Reports_GetReportSubscriptionsAsAdmin`) or power-bi/18 (`Dashboards_GetDashboardSubscriptionsAsAdmin`) instead).

The call takes no workspace ID; it accepts only optional OData query parameters — `$filter`, `$top`, and `$skip` — to narrow the returned set, limit the number of results, or page through them across the whole tenant.

Each report entry in the response carries identifying, authorship, and navigation details, including the `workspaceId` each report belongs to, since results span multiple workspaces.

## What it returns or changes

The response is an OData-wrapped collection (`AdminReports`) whose `value` array holds one `AdminReport` entry per report in the tenant. Each entry can include `id`, `name` (reports belonging to an app are prefixed `[App]`), `datasetId`, `appId`, `description`, `reportType` (`PaginatedReport` or `PowerBIReport`), `originalReportObjectId`, `isOwnedByMe`, `format`, `webUrl`, `embedUrl`, `createdBy`, `modifiedBy`, `createdDateTime`, `modifiedDateTime`, and `workspaceId`. The `$filter` parameter narrows results by an OData condition, `$top` caps the number of reports returned, and `$skip` skips a number of results for paging. This is a read-only call: it changes no tenant state.

## Who can call it and at what scope

This is a PowerBI tenant-admin operation, called under `/admin/`. Results are tenant-wide: the operation returns reports across the organization, not scoped to a single workspace. The caller must be a Fabric administrator, or authenticate as a service principal. Delegated permissions are supported. A delegated admin access token must carry the `Tenant.Read.All` or `Tenant.ReadWrite.All` scope; a service principal must not carry any admin-consent-required Power BI permission in the Azure portal.

## Limitations

Maximum 50 requests per hour, or 5 requests per minute, per tenant.
