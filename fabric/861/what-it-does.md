---
plane: Fabric
spotultra_id: "861"
operation_id: BackgroundJobs_GetCustomLivePoolSchedule
capability: spark/environment/get-custom-live-pool-schedule
method: GET
path: /v1/workspaces/{workspaceId}/environments/{environmentId}/jobs/runCustomLivePool/schedules/{scheduleId}
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 861 — BackgroundJobs_GetCustomLivePoolSchedule

## Operation

GET `/v1/workspaces/{workspaceId}/environments/{environmentId}/jobs/runCustomLivePool/schedules/{scheduleId}` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

Returns one custom live pool schedule of a Fabric environment: the recurring schedule, identified by its ID, that warms the environment's custom Spark live pool.

## What it returns or changes

This is a read operation and changes nothing. The 200 response is the schedule. Each schedule carries its `id`, `enabled`, `createdDateTime`, `configuration` and `owner` (the identity that created or last changed it). The `configuration` has a `type` of `Cron`, `Daily`, `Weekly` or `Monthly`, a `startDateTime`, an `endDateTime` and a `localTimeZoneId`, plus the fields of its type: `interval` in minutes for `Cron`, `times` for `Daily`, `times` and `weekdays` for `Weekly`, and `recurrence`, `occurrence` and `times` for `Monthly`.

## Who can call it and at what scope

The call is scoped to one schedule of one environment in one workspace. The caller needs read permission on the environment item. Delegated scopes: Environment.Read.All, Environment.ReadWrite.All, Item.Read.All or Item.ReadWrite.All. Users, service principals and managed identities are all supported.

## Limitations

Documented errors are `ScheduleNotFound`, `ItemNotFound` and `InsufficientPrivileges`. The service enforces a rate limit and returns 429 with a `Retry-After` header, in seconds, when it is exceeded. No preview or beta status is stated.
