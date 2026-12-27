---
plane: Fabric
spotultra_id: "894"
operation_id: BackgroundJobs_CreateCustomLivePoolSchedule
capability: spark/environment/create-custom-live-pool-schedule
method: POST
path: /v1/workspaces/{workspaceId}/environments/{environmentId}/jobs/runCustomLivePool/schedules
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 894 — BackgroundJobs_CreateCustomLivePoolSchedule

## Operation

POST `/v1/workspaces/{workspaceId}/environments/{environmentId}/jobs/runCustomLivePool/schedules` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

Creates a recurring schedule on a Fabric environment that warms its custom Spark live pool at set times, so the pool is provisioned without someone starting it by hand.

The body must carry `enabled` and a `configuration`. The configuration's `type` is `Cron` (an `interval` in minutes), `Daily` (a list of `times`), `Weekly` (`times` and `weekdays`) or `Monthly` (`recurrence`, `occurrence` and `times`), with a `startDateTime`, an `endDateTime` and a `localTimeZoneId`.

## What it returns or changes

Returns 201 with the new schedule (`id`, `enabled`, `createdDateTime`, `configuration` and `owner`) and a `Location` header holding its URL. Documented errors are `InsufficientPrivileges`, `ItemNotFound`, `ScheduleExceedsLimit` and `ConflictingSchedule`.

## Who can call it and at what scope

The change is scoped to one environment in one workspace. The caller needs both execute and write permissions on the environment item. Required delegated scopes: one of Environment.Execute.All or Item.Execute.All, together with one of Environment.ReadWrite.All or Item.ReadWrite.All. Users, service principals and managed identities are all supported.

## Limitations

An environment can have at most 20 schedules; past that the call fails with `ScheduleExceedsLimit`. Start and end times are read in `localTimeZoneId` and written as `YYYY-MM-DDTHH:mm:ss`, without `Z` or an offset; a start time in the past triggers a run straight away, and the end must be later than the start. Up to 100 `times` per schedule; a `Cron` `interval` is 1 to 5,270,400 minutes. The service enforces a rate limit and returns 429 with a `Retry-After` header, in seconds, when it is exceeded. No preview or beta status is stated.
