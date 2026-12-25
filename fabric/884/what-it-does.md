---
plane: Fabric
spotultra_id: "884"
operation_id: BackgroundJobs_UpdateCustomLivePoolSchedule
capability: spark/environment/update-custom-live-pool-schedule
method: PATCH
path: /v1/workspaces/{workspaceId}/environments/{environmentId}/jobs/runCustomLivePool/schedules/{scheduleId}
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 884 — BackgroundJobs_UpdateCustomLivePoolSchedule

## Operation

PATCH `/v1/workspaces/{workspaceId}/environments/{environmentId}/jobs/runCustomLivePool/schedules/{scheduleId}` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

Changes an existing custom live pool schedule of a Fabric environment: turns it on or off, or changes when it recurs. The schedule is identified by the workspace, the environment and the schedule ID.

The body must carry both `enabled` and `configuration`, so it states the whole desired schedule rather than one field. Sending the same request again leaves the schedule in the same state.

## What it returns or changes

Returns 200 with the updated schedule. Each schedule carries its `id`, `enabled`, `createdDateTime`, `configuration` and `owner` (the identity that created or last changed it). The `configuration` has a `type` of `Cron`, `Daily`, `Weekly` or `Monthly`, a `startDateTime`, an `endDateTime` and a `localTimeZoneId`, plus the fields of its type: `interval` in minutes for `Cron`, `times` for `Daily`, `times` and `weekdays` for `Weekly`, and `recurrence`, `occurrence` and `times` for `Monthly`. Documented errors are `ScheduleNotFound`, `ItemNotFound`, `InsufficientPrivileges` and `ConflictingSchedule` (the schedule conflicts with the item's current state).

## Who can call it and at what scope

The effect is scoped to one schedule of one environment in one workspace. The caller needs both execute and write permissions on the environment item. Required delegated scopes: one of Environment.Execute.All or Item.Execute.All, together with one of Environment.ReadWrite.All or Item.ReadWrite.All. Users, service principals and managed identities are all supported.

## Limitations

`startDateTime` and `endDateTime` are given in the schedule's `localTimeZoneId`, written as `YYYY-MM-DDTHH:mm:ss` without `Z` or an offset, and the end must be later than the start. `Daily`, `Weekly` and `Monthly` schedules take up to 100 `times`; a `Cron` `interval` is 1 to 5,270,400 minutes. The service enforces a rate limit and returns 429 with a `Retry-After` header, in seconds, when it is exceeded. No preview or beta status is stated.
