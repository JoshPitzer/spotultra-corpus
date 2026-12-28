---
plane: Fabric
spotultra_id: "375"
operation_id: JobScheduler_UpdateItemSchedule
capability: fabric-items/job-schedules/update
method: PATCH
path: /v1/workspaces/{workspaceId}/items/{itemId}/jobs/{jobType}/schedules/{scheduleId}
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
note: Notebook: a parameter without a cell tagged `parameters` is ignored and the run still completes. Send none to a notebook in SQL: it makes the run fail or is ignored. The types are `String`, `Integer`, `Number` and `Boolean`. Copy job: `jobType` is `Execute`. Spark job definition: `jobType` is `sparkjob`, and `executionData` takes the arguments of its runs as `{"commandLineArguments": "--country Italy"}`.
---

# Fabric 375 — JobScheduler_UpdateItemSchedule

## Operation

PATCH `/v1/workspaces/{workspaceId}/items/{itemId}/jobs/{jobType}/schedules/{scheduleId}` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation changes the settings of an existing schedule on an item, identified by its schedule id, while keeping the same schedule in place rather than creating a new one or deleting the old one. The caller supplies the full replacement settings — whether the schedule should be enabled, and its recurrence configuration (Cron, Daily, Weekly, or Monthly, with start/end time and time zone) — and optionally fresh execution data for the job type.

## What it returns or changes

On success the schedule's stored settings are replaced with the values supplied in the request, and the response returns the updated `ItemSchedule`: its `id`, `enabled` flag, `createdDateTime`, the new `configuration`, any `executionData`, and `owner`. Run settings (`executionData`) that the request leaves out stay as they are. This is a write operation: it changes the settings of the one existing schedule named by `scheduleId`; it does not create a new schedule or affect any other schedule on the item.

## Who can call it and at what scope

The effect is scoped to the caller's request: the caller must hold the delegated scopes `Item.Execute.All` and `Item.ReadWrite.All`, and must have write access to the specific item named in the path. Only the one schedule identified by `scheduleId` on the one item is changed; this is not a tenant-wide action. Both users and service principals or managed identities are supported callers.

## Limitations

None stated beyond the standard `429` rate-limit response with a `Retry-After` header.
