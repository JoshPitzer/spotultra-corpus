---
plane: Fabric
spotultra_id: "211"
operation_id: BackgroundJobs_GetExecuteSchedule
capability: data-factory/pipeline-schedules/get
method: GET
path: /v1/workspaces/{workspaceId}/dataPipelines/{dataPipelineId}/jobs/execute/schedules/{scheduleId}
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 211 — BackgroundJobs_GetExecuteSchedule

## Operation

GET `/v1/workspaces/{workspaceId}/dataPipelines/{dataPipelineId}/jobs/execute/schedules/{scheduleId}` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation retrieves the full configuration of one execute schedule belonging to a specific data pipeline. The schedule is identified by its own ID, scoped within a specific workspace and data pipeline, so the call returns exactly one schedule record rather than a list.

The returned schedule describes when the pipeline's jobs fire automatically: whether the schedule is enabled, when it was created, who owns it, and its recurrence configuration — a cron interval, a daily time list, a weekly set of weekdays, or a monthly occurrence pattern, each with a start time, end time, and time zone.

This is a read-only lookup — it does not change the schedule or the pipeline in any way, and it takes no request body.

## What it returns or changes

The 200 response is a `DataPipelineExecuteSchedule` object containing: `id` (the schedule's own ID), `enabled` (whether it currently fires), `createdDateTime` (when it was created), `configuration` (the recurrence details — cron, daily, weekly, or monthly, each with start/end times and a local time zone), and `owner` (the identity — user, service principal, service principal profile, group, or entire tenant — that created or last modified the schedule). Nothing on the server changes; this call has no write effect.

## Who can call it and at what scope

Results are caller-scoped to a single data pipeline within a single workspace, identified by the `workspaceId`, `dataPipelineId`, and `scheduleId` path parameters — not tenant-wide. The caller needs the delegated scope DataPipeline.Read.All, DataPipeline.ReadWrite.All, Item.Read.All, or Item.ReadWrite.All. Both user identities and service principal / managed identities are supported.

## Limitations

If the service rate limit is exceeded, the API returns 429 with a `Retry-After` header indicating how many seconds to wait before retrying. Calls can fail with InsufficientPrivileges if the caller lacks permission on the item, or ItemNotFound if the schedule ID does not exist. No pagination applies, since this operation returns a single item. No preview/beta flag or plan restriction is stated.
