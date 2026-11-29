---
plane: Fabric
spotultra_id: "222"
operation_id: BackgroundJobs_ScheduleApplyChanges
capability: dataflows/dataflow-jobs/schedule-apply-changes
method: POST
path: /v1/workspaces/{workspaceId}/dataflows/{dataflowId}/jobs/applyChanges/schedules
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 222 — BackgroundJobs_ScheduleApplyChanges

## Operation

POST `/v1/workspaces/{workspaceId}/dataflows/{dataflowId}/jobs/applyChanges/schedules` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation creates a recurring schedule that triggers an apply-changes job for a dataflow. Apply-changes jobs bring a dataflow's data up to date incrementally, and rather than running one on demand, this operation registers a schedule so the job runs automatically going forward. A dataflow can hold at most 20 schedules created this way; requesting more returns a ScheduleExceedsLimit error.

The caller supplies a schedule configuration — cron-style, daily, weekly, or monthly — describing the start and end time, time zone, and recurrence pattern, plus an `enabled` flag to turn the schedule on or off at creation time. Optional `executionData` can carry fixed static data that the apply-changes job type uses at run time.

This is a Preview API: Microsoft states it is provided for evaluation and development purposes only, may change based on feedback, and is not recommended for production use.

## What it returns or changes

On success (201 Created), the tenant gains a new schedule object attached to the dataflow's apply-changes job. The response body is the created DataflowSchedule, including its generated `id`, the `enabled` state, the `createdDateTime`, the `configuration` that was set, and the `owner` (the identity that created it). A `Location` header points to the URL of the new schedule. The `enabled` flag controls whether the schedule actually fires; disabling it at creation registers the schedule without triggering runs.

## Who can call it and at what scope

The operation is caller-scoped to the specific dataflow item identified by `workspaceId` and `dataflowId` — it creates a schedule on that one dataflow, not tenant-wide. The caller needs sufficient permissions on the item (an InsufficientPrivileges error is returned otherwise) and the delegated scopes Dataflow.Execute.All and Dataflow.ReadWrite.All. Only user identities are supported; service principals and managed identities are not supported for this API.

## Limitations

Preview API: not recommended for production use and subject to change. A dataflow can have a maximum of 20 schedules created via this operation; exceeding that returns a ScheduleExceedsLimit error. Requests that exceed the service rate limit receive a 429 response with a `Retry-After` header.
