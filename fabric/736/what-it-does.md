---
plane: Fabric
spotultra_id: "736"
operation_id: BackgroundJobs_DeleteExecuteSchedule
capability: data-factory/copy-job/delete-execute-schedule
method: DELETE
path: /v1/workspaces/{workspaceId}/copyJobs/{copyJobId}/jobs/execute/schedules/{scheduleId}
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 736 — BackgroundJobs_DeleteExecuteSchedule

## Operation

DELETE `/v1/workspaces/{workspaceId}/copyJobs/{copyJobId}/jobs/execute/schedules/{scheduleId}` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

Deletes one execute schedule from a copy job, so the copy job stops running automatically on that schedule's timing. The schedule is identified by the workspace, the copy job and the schedule ID.

Only the named schedule is removed; other schedules on the same copy job, the copy job item itself and any runs already started are not affected.

## What it returns or changes

A successful call returns 200 with no response body. The effect is that the schedule no longer exists on the copy job. A `ScheduleNotFound` error is returned when the schedule ID does not match a schedule of that copy job, and `ItemNotFound` when the copy job is not found.

## Who can call it and at what scope

The effect is scoped to one copy job in one workspace. The caller must have write permission on the copy job item. Required delegated scopes: CopyJob.ReadWrite.All or Item.ReadWrite.All. Both user identities and service principals or managed identities are supported.

## Limitations

The service enforces a rate limit and returns 429 with a `Retry-After` header, in seconds, when it is exceeded.
