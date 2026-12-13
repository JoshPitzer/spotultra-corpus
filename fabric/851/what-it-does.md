---
plane: Fabric
spotultra_id: "851"
operation_id: BackgroundJobs_DeleteCustomLivePoolSchedule
capability: spark/environment/delete-custom-live-pool-schedule
method: DELETE
path: /v1/workspaces/{workspaceId}/environments/{environmentId}/jobs/runCustomLivePool/schedules/{scheduleId}
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 851 — BackgroundJobs_DeleteCustomLivePoolSchedule

## Operation

DELETE `/v1/workspaces/{workspaceId}/environments/{environmentId}/jobs/runCustomLivePool/schedules/{scheduleId}` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

Deletes one schedule that warms a Fabric environment's custom Spark live pool, so the live pool job no longer starts on that schedule's timing. The schedule is identified by the workspace, the environment and the schedule ID.

Only the named schedule is removed. The environment item and its other live pool schedules stay as they are.

## What it returns or changes

A successful call returns 200 with no response body; afterwards the schedule no longer exists on the environment. `ScheduleNotFound` is returned when the schedule ID does not match a schedule of that environment, `ItemNotFound` when the environment is not found, and `InsufficientPrivileges` when the caller lacks permission.

## Who can call it and at what scope

The effect is scoped to one environment in one workspace. The caller needs both execute and write permissions on the environment item. Required delegated scopes: one of Environment.Execute.All or Item.Execute.All, together with one of Environment.ReadWrite.All or Item.ReadWrite.All. Users, service principals and managed identities are all supported.

## Limitations

Deletion cannot be undone; to pause a schedule but keep it, set `enabled` to false with fabric/884 instead. The service enforces a rate limit and returns 429 with a `Retry-After` header, in seconds, when it is exceeded. No preview or beta status is stated.
