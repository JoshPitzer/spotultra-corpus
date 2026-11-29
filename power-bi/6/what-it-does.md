---
plane: PowerBI
spotultra_id: "6"
operation_id: Admin_GetActivityEvents
capability: tenant-inventory-audit/tenant-audit-reads/activity-events
method: GET
path: /v1.0/myorg/admin/activityevents
host: api.powerbi.com
is_write: false
document: what-it-does
---

# PowerBI 6 — Admin_GetActivityEvents

## Operation

GET `/v1.0/myorg/admin/activityevents` — PowerBI plane, `api.powerbi.com`.

## What it does

This operation returns the tenant's audit log of user activity events — a record of actions such as viewing a report, viewing a dashboard, or other tracked operations performed across the organization's Power BI content. Each event captures who performed the action, when it happened, what was acted on, and where the action originated from.

Callers select the window of activity to retrieve by supplying a start and end date-time, which must fall within the same UTC day and within the last 28 days, or by supplying a continuation token to keep paging through a previously started query. An optional `$filter` parameter narrows the returned events to a specific `Activity` type, a specific `UserId`, or both, using 'eq' and 'and' operators.

Because the result set for an active tenant can be large, the response is paged: it returns a batch of activity event entities along with a continuation token and URI that the caller uses to retrieve the next batch of results for the same query window.

## What it returns or changes

The response is an `ActivityEventResponse` containing `activityEventEntities` — an array of individual activity event objects — plus `continuationUri` and `continuationToken` for retrieving further pages. Individual events carry fields describing the event, such as an identifier, creation time, operation and activity name, the user who performed it, their client IP, and, where relevant, the workspace, artifact, report, or capacity the activity touched. The `startDateTime` and `endDateTime` parameters set the audit window; `$filter` narrows by activity type and/or user; `continuationToken` resumes a prior query.

## Who can call it and at what scope

This is a tenant-admin operation under `/admin/`: it returns activity events for the whole tenant, not only events belonging to the calling user. The caller must be a Fabric administrator, or authenticate using a service principal; delegated permissions are supported. The required scope is Tenant.Read.All or Tenant.ReadWrite.All, relevant only when authenticating via a standard delegated admin access token — it must not be present when authenticating via a service principal. When authenticating as a service principal, the app must not have any admin-consent-required Power BI permissions configured on it in the Azure portal.

## Limitations

Maximum 200 requests per hour. Activity logging isn't supported for Microsoft Cloud Deutschland. The queried start and end date-time must fall within the same UTC day and within the last 28 days.
