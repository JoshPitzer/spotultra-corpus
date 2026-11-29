---
plane: Fabric
spotultra_id: "764"
operation_id: BackgroundJobs_GetExecuteSchedule
capability: data-factory/copy-job/get-execute-schedule
method: GET
path: /v1/workspaces/{workspaceId}/copyJobs/{copyJobId}/jobs/execute/schedules/{scheduleId}
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 764 — BackgroundJobs_GetExecuteSchedule

## Operation

GET `/v1/workspaces/{workspaceId}/copyJobs/{copyJobId}/jobs/execute/schedules/{scheduleId}` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

Gets one execute schedule of a copy job by its schedule ID, returning its full recurrence configuration, enabled state and owner.

## What it returns or changes

Returns 200 with the schedule: `id`, `enabled`, `createdDateTime`, `configuration` and `owner` (with `id`, `displayName`, `type` and type-specific details such as a user principal name or app ID). The `configuration.type` value picks the recurrence pattern: `Cron` (a fixed `interval` in minutes), `Daily` (a list of `times`), `Weekly` (`times` plus `weekdays`) or `Monthly` (`recurrence`, an `occurrence` and `times`). Every configuration also carries `startDateTime`, `endDateTime` and `localTimeZoneId`. `ScheduleNotFound` is returned when the schedule does not exist on that copy job.

## Who can call it and at what scope

The read is scoped to one copy job in one workspace. The caller must have read permission on the copy job item. Required delegated scopes: CopyJob.Read.All, CopyJob.ReadWrite.All, Item.Read.All or Item.ReadWrite.All. Both user identities and service principals or managed identities are supported.

## Limitations

The service enforces a rate limit and returns 429 with a `Retry-After` header, in seconds, when it is exceeded.
