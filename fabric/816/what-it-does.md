---
plane: Fabric
spotultra_id: "816"
operation_id: BackgroundJobs_ScheduleExecute
capability: data-factory/copy-job/schedule-execute
method: POST
path: /v1/workspaces/{workspaceId}/copyJobs/{copyJobId}/jobs/execute/schedules
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 816 — BackgroundJobs_ScheduleExecute

## Operation

POST `/v1/workspaces/{workspaceId}/copyJobs/{copyJobId}/jobs/execute/schedules` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

Creates a new execute schedule on a copy job so it runs automatically on a recurring cadence (cron interval, daily, weekly or monthly) without anyone starting it.

## What it returns or changes

The request body carries `enabled` and a `configuration`. The `configuration.type` value picks the recurrence pattern: `Cron` (a fixed `interval` in minutes), `Daily` (a list of `times`), `Weekly` (`times` plus `weekdays`) or `Monthly` (`recurrence`, an `occurrence` and `times`). Every configuration also carries `startDateTime`, `endDateTime` and `localTimeZoneId`. Returns 201 with the created schedule (`id`, `enabled`, `createdDateTime`, `configuration`, `owner`) and a `Location` header with the new schedule's URL. Existing schedules are not changed.

## Who can call it and at what scope

The change is scoped to one copy job in one workspace. The caller must have write and execute permissions on the copy job item. Required delegated scopes: (CopyJob.Execute.All or Item.Execute.All) and (CopyJob.ReadWrite.All or Item.ReadWrite.All). Both user identities and service principals or managed identities are supported.

## Limitations

A copy job is subject to the platform limit on schedules per item across all job types, and disabled schedules count toward that limit; going over it returns `ScheduleExceedsLimit`. The spec does not state the number. The service enforces a rate limit and returns 429 with a `Retry-After` header, in seconds, when it is exceeded.
