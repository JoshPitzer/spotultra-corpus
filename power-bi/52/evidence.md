---
plane: PowerBI
spotultra_id: "52"
operation_id: Reports_GetReportSubscriptionsAsAdmin
capability: tenant-inventory-audit/admin-reports/subscriptions
method: GET
path: /v1.0/myorg/admin/reports/{reportId}/subscriptions
host: api.powerbi.com
is_write: false
document: evidence
---

# PowerBI 52 — Reports_GetReportSubscriptionsAsAdmin

## Spec source

`tools/sources/authoring/tenant-inventory-audit/actions/admin-reports.json` — the operation located by `"x-spotultra-spotultra-id": "52"` on the PowerBI plane.

## Documentation sources

### `tools/sources/authoring/tenant-inventory-audit/actions/admin-reports.json` (spec record)

"Returns a list of report subscriptions along with subscriber details. This is a preview API call." (`paths["/v1.0/myorg/admin/reports/{reportId}/subscriptions"]["get"].summary`)
Permissions: "The user must be a Fabric administrator or authenticate using a service principal." (`paths["/v1.0/myorg/admin/reports/{reportId}/subscriptions"]["get"].description`) "Delegated permissions are supported." (`paths["/v1.0/myorg/admin/reports/{reportId}/subscriptions"]["get"].description`)
Required Scope: "Tenant.Read.All or Tenant.ReadWrite.All" (`paths["/v1.0/myorg/admin/reports/{reportId}/subscriptions"]["get"].description`)
Limitations: "Maximum 200 requests per hour." (`paths["/v1.0/myorg/admin/reports/{reportId}/subscriptions"]["get"].description`)
Note that "This is a preview API call" (`paths["/v1.0/myorg/admin/reports/{reportId}/subscriptions"]["get"].summary`) is stated explicitly in the operation summary on this documentation page.

### https://learn.microsoft.com/en-us/rest/api/power-bi/admin/reports-get-report-subscriptions-as-admin

Request: `GET https://api.powerbi.com/v1.0/myorg/admin/reports/{reportId}/subscriptions` — `reportId` is the only, required path parameter.
Response schema `Subscriptions` wraps a `value` array of `Subscription` objects, each carrying `id`, `title`, `artifactId`, `artifactDisplayName`, `subArtifactDisplayName` (the page name of the report), `artifactType`, `isEnabled`, `frequency`, `startDate`, `endDate`, `linkToContent`, `previewImage`, `attachmentFormat`, and `users` (an array of `SubscriptionUser` — `displayName`, `emailAddress`, `identifier`, `graphId`, `principalType` — each detailing one subscriber).
