---
plane: PowerBI
spotultra_id: "18"
operation_id: Dashboards_GetDashboardSubscriptionsAsAdmin
capability: tenant-inventory-audit/admin-dashboards/subscriptions
method: GET
path: /v1.0/myorg/admin/dashboards/{dashboardId}/subscriptions
host: api.powerbi.com
is_write: false
document: evidence
---

# PowerBI 18 — Dashboards_GetDashboardSubscriptionsAsAdmin

## Spec source

`tools/sources/authoring/tenant-inventory-audit/actions/admin-dashboards.json` — the operation located by `"x-spotultra-spotultra-id": "18"` on the PowerBI plane.

## Documentation sources

### `tools/sources/authoring/tenant-inventory-audit/actions/admin-dashboards.json` (spec record)

Returns a list of dashboard subscriptions along with subscriber details. This is a preview API call. (`paths["/v1.0/myorg/admin/dashboards/{dashboardId}/subscriptions"]["get"].summary`)
Permissions: the user must be a Fabric administrator or authenticate using a service principal. Delegated permissions are supported. (`paths["/v1.0/myorg/admin/dashboards/{dashboardId}/subscriptions"]["get"].description`)
Required Scope: Tenant.Read.All or Tenant.ReadWrite.All. (`paths["/v1.0/myorg/admin/dashboards/{dashboardId}/subscriptions"]["get"].description`)
Limitations: maximum 200 requests per hour. (`paths["/v1.0/myorg/admin/dashboards/{dashboardId}/subscriptions"]["get"].description`)

### https://learn.microsoft.com/en-us/rest/api/power-bi/admin/dashboards-get-dashboard-subscriptions-as-admin

Interface: `GET https://api.powerbi.com/v1.0/myorg/admin/dashboards/{dashboardId}/subscriptions`.
URI parameter: `dashboardId` (path, required, string, uuid) — the dashboard ID.
Response `Subscriptions` (OData wrapper) contains `@odata.context` and `value` (array of `Subscription`).
`Subscription` fields: `id`, `title` (the app name), `artifactId`, `artifactDisplayName`, `artifactType` (for example Report, Dashboard, or Dataset), `subArtifactDisplayName`, `isEnabled`, `frequency`, `startDate`, `endDate`, `linkToContent`, `previewImage`, `attachmentFormat`, and `users` (array of `SubscriptionUser`).
`SubscriptionUser` fields: `displayName`, `emailAddress`, `identifier`, `graphId` (identifier of the principal in Microsoft Graph, only available for admin APIs), `principalType`, `profile`, `userType`.
Sample response shows a subscription with `id`, `title`, `artifactId`, `artifactDisplayName`, `artifactType`, `isEnabled`, `frequency`, `startDate`, `endDate`, `linkToContent`, `previewImage`, and a `users` array containing subscriber details such as `displayName`, `emailAddress`, `identifier`, `graphId`, and `principalType`.
