---
plane: PowerBI
spotultra_id: "36"
operation_id: Reports_GetReportsInGroupAsAdmin
capability: tenant-inventory-audit/admin-group-contents/reports
method: GET
path: /v1.0/myorg/admin/groups/{groupId}/reports
host: api.powerbi.com
is_write: false
document: evidence
---

# PowerBI 36 — Reports_GetReportsInGroupAsAdmin

## Spec source

`tools/sources/authoring/tenant-inventory-audit/actions/admin-group-contents.json` — the operation located by `"x-spotultra-spotultra-id": "36"` on the PowerBI plane.

## Documentation sources

### `tools/sources/authoring/tenant-inventory-audit/actions/admin-group-contents.json` (spec record)

"Returns a list of reports from the specified workspace." (`paths["/v1.0/myorg/admin/groups/{groupId}/reports"]["get"].summary`)
Permissions: "The user must be a Fabric administrator or authenticate using a service principal." (`paths["/v1.0/myorg/admin/groups/{groupId}/reports"]["get"].description`) "Delegated permissions are supported." (`paths["/v1.0/myorg/admin/groups/{groupId}/reports"]["get"].description`)
"When running under service prinicipal authentication, an app must not have any admin-consent required premissions for Power BI set on it in the Azure portal." (`paths["/v1.0/myorg/admin/groups/{groupId}/reports"]["get"].description`)
Required Scope: "Tenant.Read.All or Tenant.ReadWrite.All" (`paths["/v1.0/myorg/admin/groups/{groupId}/reports"]["get"].description`) — "Relevant only when authenticating via a standard delegated admin access token. Must not be present when authentication via a service principal is used." (`paths["/v1.0/myorg/admin/groups/{groupId}/reports"]["get"].description`)
Limitations: "Maximum 200 requests per hour." (`paths["/v1.0/myorg/admin/groups/{groupId}/reports"]["get"].description`)

### https://learn.microsoft.com/en-us/rest/api/power-bi/admin/reports-get-reports-in-group-as-admin

Request: `GET https://api.powerbi.com/v1.0/myorg/admin/groups/{groupId}/reports`, with optional `$filter`, `$top`, `$skip` query parameters.
Response schema `AdminReports` wraps a `value` array of `AdminReport` objects, each carrying fields such as `id`, `name` (App reports start with the prefix `[App]`), `datasetId`, `appId`, `description`, `reportType` (`PaginatedReport` or `PowerBIReport`), `originalReportObjectId`, `isOwnedByMe`, `format`, `webUrl`, `embedUrl`, `createdBy`, `modifiedBy`, `createdDateTime`, `modifiedDateTime`, and `workspaceId`.
The `users` and `subscriptions` properties on the report object are documented as "(Empty value)"/"(Empty Value)" and slated for removal; the documentation points instead to the dedicated Get Report Users as Admin and Get Report Subscriptions as Admin calls for that information.
