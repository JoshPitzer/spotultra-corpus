---
plane: Fabric
spotultra_id: "212"
operation_id: BackgroundJobs_UpdateExecuteSchedule
capability: data-factory/pipeline-schedules/update
method: PATCH
path: /v1/workspaces/{workspaceId}/dataPipelines/{dataPipelineId}/jobs/execute/schedules/{scheduleId}
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 212 — BackgroundJobs_UpdateExecuteSchedule

## Operation

PATCH `/v1/workspaces/{workspaceId}/dataPipelines/{dataPipelineId}/jobs/execute/schedules/{scheduleId}` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation updates an existing execute schedule that is already attached to a data pipeline. The caller identifies the workspace, the data pipeline, and the specific schedule by ID, and submits a replacement schedule body: whether the schedule is enabled, and the schedule's configuration (a Cron, Daily, Weekly, or Monthly plan with its start time, end time, time zone, and recurrence pattern).

It does not create a new schedule and does not remove one — it replaces the settings of the one schedule identified by `scheduleId`. A common use is changing when a pipeline runs (times, recurrence, or time zone), or temporarily disabling a schedule without deleting it.

## What it returns or changes

On success, the pipeline's schedule state changes to match the submitted configuration and enabled flag. The response is the updated `DataPipelineExecuteSchedule` object: the schedule `id`, the `enabled` flag, the `createdDateTime`, the resulting `configuration` (Cron, Daily, Weekly, or Monthly, with its start/end times, time zone, and recurrence detail), and the `owner` (the identity that created or last modified the schedule).

The `enabled` field toggles whether the schedule fires jobs at all. The `configuration.type` determines which recurrence fields apply — for example, a Cron schedule uses an interval in minutes, while a Weekly schedule uses a list of weekdays and time slots.

## Who can call it and at what scope

Effects are scoped to the single data pipeline and schedule identified in the request — this is not a tenant-wide change. The caller needs a data pipeline item permission level sufficient for execute and read/write access: the required delegated scopes are (DataPipeline.Execute.All or Item.Execute.All) and (DataPipeline.ReadWrite.All or Item.ReadWrite.All). Supported identities are Microsoft Entra users, service principals, and managed identities.

## Limitations

The service enforces a per-tenant rate limit; when exceeded, it returns 429 with a `Retry-After` header. If the caller lacks sufficient permissions on the item, or the workspace, pipeline, or schedule ID does not exist, the request fails with InsufficientPrivileges or ItemNotFound respectively.
