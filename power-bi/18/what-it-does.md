---
plane: PowerBI
spotultra_id: "18"
operation_id: Dashboards_GetDashboardSubscriptionsAsAdmin
capability: tenant-inventory-audit/admin-dashboards/subscriptions
method: GET
path: /v1.0/myorg/admin/dashboards/{dashboardId}/subscriptions
host: api.powerbi.com
is_write: false
document: what-it-does
---

# PowerBI 18 — Dashboards_GetDashboardSubscriptionsAsAdmin

## Operation

GET `/v1.0/myorg/admin/dashboards/{dashboardId}/subscriptions` — PowerBI plane, `api.powerbi.com`.

## What it does

This is a tenant-admin operation under `/admin/` that returns the email subscriptions set up for one specific dashboard, identified by its dashboard ID in the path, together with the details of who is subscribed. It works for any dashboard in the tenant, not only dashboards the caller personally owns or has been granted access to. Microsoft documents this as a preview API call. Microsoft documents these fields as deprecated: `value[].users` in the response (to be removed in an upcoming release, though this operation still returns it filled).

## What it returns or changes

This is a read-only call; it changes no tenant state and takes no optional parameters beyond the dashboard ID in the path. The response is an OData-wrapped array (`Subscriptions`) of `Subscription` entries. Each entry reports the subscription `id`, `title` (the app name), the subscribed item's `artifactId`, `artifactDisplayName`, and `artifactType`, whether the subscription `isEnabled`, its `frequency`, `startDate` and `endDate`, whether it `linkToContent`, whether it includes a `previewImage`, its `attachmentFormat`, and a `users` array of subscriber details. Each subscriber entry reports `displayName`, `emailAddress`, `identifier`, `graphId` (a Microsoft Graph identifier available only through admin APIs like this one), `principalType`, and `userType`.

## Who can call it and at what scope

This is a tenant-admin operation: it can be called against any dashboard in the tenant, and the caller's authority to see the subscription and subscriber details comes from their administrator role rather than from personal access to the dashboard. The caller must be a Fabric administrator or authenticate using a service principal; delegated permissions are supported. When authenticating with a standard delegated admin access token, the caller needs the delegated scope Tenant.Read.All or Tenant.ReadWrite.All.

## Limitations

Maximum 200 requests per hour. This is documented as a preview API call.
