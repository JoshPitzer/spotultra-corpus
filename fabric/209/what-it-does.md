---
plane: Fabric
spotultra_id: "209"
operation_id: BackgroundJobs_ScheduleExecute
capability: data-factory/pipeline-schedules/create
method: POST
path: /v1/workspaces/{workspaceId}/dataPipelines/{dataPipelineId}/jobs/execute/schedules
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
note: This takes no values for the pipeline's parameters: use fabric/372 with the job type `Pipeline`.
---

# Fabric 209 — BackgroundJobs_ScheduleExecute

## Operation

POST `/v1/workspaces/{workspaceId}/dataPipelines/{dataPipelineId}/jobs/execute/schedules` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation creates a brand-new execute schedule for a data pipeline, setting up a recurring trigger — cron, daily, weekly, or monthly — so the data pipeline runs automatically on that cadence without a person starting it each time. A data pipeline can hold at most 20 schedulers at once. A schedule made here passes no values to the pipeline's parameters; one made with fabric/372 can.

The caller supplies whether the new schedule starts out enabled and the recurrence configuration describing when it fires. On success, Fabric creates the schedule and returns it, including a `Location` header pointing at the new schedule's URL.

## What it returns or changes

Creating a schedule adds a new recurring trigger to the data pipeline; it does not modify or remove any existing schedule. The response returns the created schedule's ID, its enabled state, its creation timestamp, its recurrence configuration, and the owning identity.

The `configuration` field determines the recurrence pattern and can be a Cron interval or a Daily, Weekly, or Monthly time-based pattern. The `enabled` field controls whether the new schedule is active immediately.

## Who can call it and at what scope

Effects are scoped to the single data pipeline and workspace named in the request — not tenant-wide. The required delegated scopes are (DataPipeline.Execute.All or Item.Execute.All) and (DataPipeline.ReadWrite.All or Item.ReadWrite.All). Both interactive users and service principals or managed identities are supported.

## Limitations

A data pipeline can hold a maximum of 20 schedulers; exceeding this returns a ScheduleExceedsLimit error. The service also enforces a rate limit, returning 429 Too Many Requests with a `Retry-After` header when exceeded.
