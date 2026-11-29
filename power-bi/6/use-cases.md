---
plane: PowerBI
spotultra_id: "6"
operation_id: Admin_GetActivityEvents
capability: tenant-inventory-audit/tenant-audit-reads/activity-events
method: GET
path: /v1.0/myorg/admin/activityevents
host: api.powerbi.com
is_write: false
document: use-cases
---

# PowerBI 6 — Admin_GetActivityEvents

## 1. Investigating a specific user's activity

A tenant admin is asked to confirm what a particular user did in Power BI on a given day, such as which reports they viewed. They query the activity events for that day and filter by the user's ID to build a timeline of their actions.

## 2. Building a compliance audit trail

A tenant admin needs to produce a record of all Power BI activity in the tenant for a recent time window to satisfy a compliance review. They retrieve the activity events for the requested date range, paging through the continuation token as needed to capture the full set of events.

## 3. Confirming whether an activity occurred tenant-wide

A tenant admin wants to know whether any user viewed a specific report on a particular day. They query activity events for that day, filtering by the "ViewReport" activity type, to see whether and when the event occurred anywhere in the tenant.
