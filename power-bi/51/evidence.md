---
plane: PowerBI
spotultra_id: "51"
operation_id: Reports_GetReportsAsAdmin
capability: tenant-inventory-audit/admin-reports/list
method: GET
path: /v1.0/myorg/admin/reports
host: api.powerbi.com
is_write: false
document: evidence
---

# PowerBI 51 — Reports_GetReportsAsAdmin

## Spec source

`tools/sources/authoring/tenant-inventory-audit/actions/admin-reports.json` — the operation located by `"x-spotultra-spotultra-id": "51"` on the PowerBI plane.

## Documentation sources

### `tools/sources/authoring/tenant-inventory-audit/actions/admin-reports.json` (spec record)

"Returns a list of reports for the organization." (`paths["/v1.0/myorg/admin/reports"]["get"].summary`)
Permissions: "The user must be a Fabric administrator or authenticate using a service principal." (`paths["/v1.0/myorg/admin/reports"]["get"].description`) "Delegated permissions are supported." (`paths["/v1.0/myorg/admin/reports"]["get"].description`)
"When running under service prinicipal authentication, an app must not have any admin-consent required premissions for Power BI set on it in the Azure portal." (`paths["/v1.0/myorg/admin/reports"]["get"].description`)
Required Scope: "Tenant.Read.All or Tenant.ReadWrite.All" (`paths["/v1.0/myorg/admin/reports"]["get"].description`) — "Relevant only when authenticating via a standard delegated admin access token. Must not be present when authentication via a service principal is used." (`paths["/v1.0/myorg/admin/reports"]["get"].description`)
Limitations: "Maximum 50 requests per hour or 5 requests per minute, per tenant." (`paths["/v1.0/myorg/admin/reports"]["get"].description`)

### https://learn.microsoft.com/en-us/rest/api/power-bi/admin/reports-get-reports-as-admin

Request: `GET https://api.powerbi.com/v1.0/myorg/admin/reports`, with optional `$filter`, `$top`, `$skip` query parameters. No workspace/group ID path parameter is required — the operation returns reports across the whole organization.
Response schema `AdminReports` wraps a `value` array of `AdminReport` objects, each carrying fields such as `id`, `name` (App reports start with the prefix `[App]`), `datasetId`, `appId`, `description`, `reportType` (`PaginatedReport` or `PowerBIReport`), `originalReportObjectId`, `isOwnedByMe`, `format`, `webUrl`, `embedUrl`, `createdBy`, `modifiedBy`, `createdDateTime`, `modifiedDateTime`, and `workspaceId`. The sample response for this operation shows `workspaceId` populated on each report entry, since results span multiple workspaces across the tenant.
The `users` and `subscriptions` properties on the report object are documented as "(Empty value)"/"(Empty Value)" and slated for removal; the documentation points instead to the dedicated Get Report Users as Admin and Get Report Subscriptions as Admin calls for that information.
