---
plane: PowerBI
spotultra_id: "52"
operation_id: Reports_GetReportSubscriptionsAsAdmin
capability: tenant-inventory-audit/admin-reports/subscriptions
method: GET
path: /v1.0/myorg/admin/reports/{reportId}/subscriptions
host: api.powerbi.com
is_write: false
document: what-it-does
---

# PowerBI 52 — Reports_GetReportSubscriptionsAsAdmin

## Operation

GET `/v1.0/myorg/admin/reports/{reportId}/subscriptions` — PowerBI plane, `api.powerbi.com`.

## What it does

This operation returns the email subscriptions for one specific report, along with the details of each subscriber. It is a Power BI admin API: it is called by a tenant-level administrator (or a service principal acting in that capacity) to inspect who is subscribed to a given report and how those subscriptions are configured, without needing access to the workspace that holds the report. Microsoft documents these fields as deprecated: `value[].users` in the response (to be removed in an upcoming release, though this operation still returns it filled).

The call requires the report ID as its only path parameter, identifying the exact report whose subscriptions are being retrieved. The documentation states this is a preview API call.

Each subscription entry in the response describes one email subscription: its schedule, whether it is enabled, how the report is attached or linked, and the list of people subscribed to it.

## What it returns or changes

The response is an OData-wrapped collection (`Subscriptions`) whose `value` array holds one `Subscription` entry per email subscription on the report. Each entry can include `id`, `title`, `artifactId`, `artifactDisplayName`, `subArtifactDisplayName` (the subscribed report page's name), `artifactType`, `isEnabled`, `frequency`, `startDate`, `endDate`, `linkToContent`, `previewImage`, `attachmentFormat`, and `users` — an array of subscriber details (`displayName`, `emailAddress`, `identifier`, `graphId`, `principalType`) for each person on the subscription. This is a read-only call: it changes no tenant state.

## Who can call it and at what scope

This is a PowerBI tenant-admin operation, called under `/admin/`. Results are scoped to the single report named by `reportId`, but the caller's authority to read that report's subscriptions is tenant-wide: the caller must be a Fabric administrator, or authenticate as a service principal, rather than needing access to the workspace that holds the report. Delegated permissions are supported. A delegated admin access token must carry the `Tenant.Read.All` or `Tenant.ReadWrite.All` scope.

## Limitations

Maximum 200 requests per hour. This is a preview API call.
