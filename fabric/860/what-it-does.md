---
plane: Fabric
spotultra_id: "860"
operation_id: BackgroundJobs_ListCustomLivePoolSchedules
capability: spark/environment/list-custom-live-pool-schedules
method: GET
path: /v1/workspaces/{workspaceId}/environments/{environmentId}/jobs/runCustomLivePool/schedules
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 860 — BackgroundJobs_ListCustomLivePoolSchedules

## Operation

GET `/v1/workspaces/{workspaceId}/environments/{environmentId}/jobs/runCustomLivePool/schedules` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

Lists the custom live pool schedules of one Fabric environment: every recurring schedule that warms the environment's custom Spark live pool, enabled or not. The results are paginated.

## What it returns or changes

This is a read operation and changes nothing. The 200 response has a `value` array of schedules. Each schedule carries its `id`, `enabled`, `createdDateTime`, `configuration` and `owner` (the identity that created or last changed it). The `configuration` has a `type` of `Cron`, `Daily`, `Weekly` or `Monthly`, a `startDateTime`, an `endDateTime` and a `localTimeZoneId`, plus the fields of its type: `interval` in minutes for `Cron`, `times` for `Daily`, `times` and `weekdays` for `Weekly`, and `recurrence`, `occurrence` and `times` for `Monthly`. When more results remain, `continuationToken` and `continuationUri` point to the next page; pass the token back as the `continuationToken` query parameter.

## Who can call it and at what scope

The call is scoped to one environment in one workspace. The caller needs read permission on the environment item. Delegated scopes: Environment.Read.All, Environment.ReadWrite.All, Item.Read.All or Item.ReadWrite.All. Users, service principals and managed identities are all supported.

## Limitations

The API is paginated. Documented errors are `ItemNotFound` and `InsufficientPrivileges`. The service enforces a rate limit and returns 429 with a `Retry-After` header, in seconds, when it is exceeded. No preview or beta status is stated.
