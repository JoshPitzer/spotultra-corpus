---
plane: Fabric
spotultra_id: "371"
operation_id: JobScheduler_ListItemSchedules
capability: fabric-items/job-schedules/list
method: GET
path: /v1/workspaces/{workspaceId}/items/{itemId}/jobs/{jobType}/schedules
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
note: The list leaves out the values a schedule passes to its runs (`executionData`): read one schedule with fabric/374 for them. Copy job: `jobType` is `Execute`.
---

# Fabric 371 — JobScheduler_ListItemSchedules

## Operation

GET `/v1/workspaces/{workspaceId}/items/{itemId}/jobs/{jobType}/schedules` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation retrieves every schedule that has been configured for a specific job type on a specific Fabric item. A schedule tells Fabric when to run a job automatically — for example a semantic model refresh or a pipeline run — instead of the caller triggering it on demand. Each schedule in the result carries its enabled state, when it was created, its recurrence configuration (Cron, Daily, Weekly, or Monthly), and the identity that owns it.

The result set is scoped to the one item and one job type named in the request path; it does not return schedules for other items, other job types on the same item, or other workspaces. The response supports pagination through a continuation token, so a caller retrieving a large number of schedules works through the result set page by page.

## What it returns or changes

The response is an `ItemSchedules` object whose `value` array lists each schedule's `id`, `enabled` flag, `createdDateTime`, `configuration` (the recurrence type and its start/end time, time zone, and — depending on type — interval, times, or weekdays), and `owner` (the principal that created or last modified the schedule). When more results remain, the response also carries a `continuationToken` and `continuationUri` for fetching the next page. This is a read-only operation: it changes nothing in the tenant.

## Who can call it and at what scope

Results are scoped to the caller: the caller must hold the required delegated scope for the item — either the generic `Item.ReadWrite.All` or `Item.Read.All`, or the item-type-specific equivalent (for example `Notebook.ReadWrite.All` or `Notebook.Read.All`) — and must have access to the item itself. This is not a tenant-wide administrative listing; it returns only the schedules of the one item named in the request. Both users and service principals or managed identities are supported callers.

## Limitations

The response is paginated; a caller must follow the continuation token to retrieve all schedules when the item has more than fit on one page. No other rate limit or plan restriction is stated beyond the standard `429` rate-limit response with a `Retry-After` header.
