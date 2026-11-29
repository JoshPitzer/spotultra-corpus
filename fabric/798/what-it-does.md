---
plane: Fabric
spotultra_id: "798"
operation_id: BackgroundJobs_UpdateExecuteSchedule
capability: data-factory/copy-job/update-execute-schedule
method: PATCH
path: /v1/workspaces/{workspaceId}/copyJobs/{copyJobId}/jobs/execute/schedules/{scheduleId}
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 798 — BackgroundJobs_UpdateExecuteSchedule

## Operation

PATCH `/v1/workspaces/{workspaceId}/copyJobs/{copyJobId}/jobs/execute/schedules/{scheduleId}` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

Updates an existing execute schedule of a copy job: its enabled state and its recurrence configuration. Use it to retime a schedule or to turn it off without deleting it.

## What it returns or changes

The request body must carry `enabled` and a full `configuration`; it replaces the schedule's settings rather than patching single fields. The `configuration.type` value picks the recurrence pattern: `Cron` (a fixed `interval` in minutes), `Daily` (a list of `times`), `Weekly` (`times` plus `weekdays`) or `Monthly` (`recurrence`, an `occurrence` and `times`). Every configuration also carries `startDateTime`, `endDateTime` and `localTimeZoneId`. Returns 200 with the updated schedule (`id`, `enabled`, `createdDateTime`, `configuration`, `owner`). `ScheduleNotFound` is returned when the schedule does not exist on that copy job.

## Who can call it and at what scope

The change is scoped to one schedule of one copy job in one workspace. The caller must have write and execute permissions on the copy job item. Required delegated scopes: (CopyJob.Execute.All or Item.Execute.All) and (CopyJob.ReadWrite.All or Item.ReadWrite.All). Both user identities and service principals or managed identities are supported.

## Limitations

The service enforces a rate limit and returns 429 with a `Retry-After` header, in seconds, when it is exceeded.
