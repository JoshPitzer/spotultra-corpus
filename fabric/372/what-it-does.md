---
plane: Fabric
spotultra_id: "372"
operation_id: JobScheduler_CreateItemSchedule
capability: fabric-items/job-schedules/create
method: POST
path: /v1/workspaces/{workspaceId}/items/{itemId}/jobs/{jobType}/schedules
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
note: Notebook: a parameter without a cell tagged `parameters` is ignored and the run still completes. Send none to a notebook in SQL: it makes the run fail or is ignored. The types are `String`, `Integer`, `Number` and `Boolean`. Dataflow: `ApplyChanges` schedules applying its changes. Copy job: `jobType` is `Execute`. Spark job definition: `jobType` is `sparkjob`, and `executionData` takes the arguments of its runs as `{"commandLineArguments": "--country Italy"}`. `Cron` with a start in the future: the first run comes at `startDateTime`, the next ones every `interval` minutes; one exactly at `endDateTime` still runs.
---

# Fabric 372 — JobScheduler_CreateItemSchedule

## Operation

POST `/v1/workspaces/{workspaceId}/items/{itemId}/jobs/{jobType}/schedules` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation creates a new automatic run schedule for a specific job type on a specific Fabric item, so the job runs on its own timing instead of only being triggered on demand. The caller supplies the recurrence — a Cron interval, or a Daily, Weekly, or Monthly pattern — along with a start and end time, a time zone, and whether the schedule starts out enabled. An item is limited to a maximum of 20 schedules. A pipeline takes the values of its parameters in `executionData`, as `{"parameters": {"<name>": <value>}}`.

Some item job types also accept execution data: fixed static data specific to that job type that travels with the schedule and is used each time the job runs.

## What it returns or changes

On success this creates a new schedule record on the item and returns the created `ItemSchedule` — including its generated schedule `id`, the `enabled` flag, `createdDateTime`, the `configuration` that was set, and the `owner` (the caller who created it). The response also includes a `Location` header with the URL of the new schedule. This is a write operation: it adds a new schedule to the item's job scheduler; it does not modify or remove any existing schedule.

## Who can call it and at what scope

The effect is scoped to the caller's request: the caller must hold the delegated scopes `Item.Execute.All` and `Item.ReadWrite.All`, and must have write access to the specific item named in the path. The new schedule is created only for the item and job type in the request, not tenant-wide. Both users and service principals or managed identities are supported callers.

## Limitations

An item can hold a maximum of 20 schedules; attempting to create beyond that limit returns the `ScheduleExceedsLimit` error. No other rate limit or plan restriction is stated beyond the standard `429` rate-limit response with a `Retry-After` header.
