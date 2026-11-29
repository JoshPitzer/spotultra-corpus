---
plane: Fabric
spotultra_id: "763"
operation_id: BackgroundJobs_ListExecuteSchedules
capability: data-factory/copy-job/list-execute-schedules
method: GET
path: /v1/workspaces/{workspaceId}/copyJobs/{copyJobId}/jobs/execute/schedules
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 763 — BackgroundJobs_ListExecuteSchedules

## Operation

GET `/v1/workspaces/{workspaceId}/copyJobs/{copyJobId}/jobs/execute/schedules` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

Lists the execute schedules defined on one copy job, the recurring triggers that run it automatically. Each entry shows whether the schedule is enabled and when it fires.

## What it returns or changes

Returns 200 with a `value` array of schedules. Each schedule has `id`, `enabled`, `createdDateTime`, `configuration` and `owner` (the principal that owns the schedule). The `configuration.type` value picks the recurrence pattern: `Cron` (a fixed `interval` in minutes), `Daily` (a list of `times`), `Weekly` (`times` plus `weekdays`) or `Monthly` (`recurrence`, an `occurrence` and `times`). Every configuration also carries `startDateTime`, `endDateTime` and `localTimeZoneId`. The list is paginated with `continuationToken` and `continuationUri`.

## Who can call it and at what scope

The read is scoped to one copy job in one workspace. The caller must have read permission on the copy job item. Required delegated scopes: CopyJob.Read.All, CopyJob.ReadWrite.All, Item.Read.All or Item.ReadWrite.All. Both user identities and service principals or managed identities are supported.

## Limitations

The service enforces a rate limit and returns 429 with a `Retry-After` header, in seconds, when it is exceeded. Results are paginated.
