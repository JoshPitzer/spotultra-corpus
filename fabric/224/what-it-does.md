---
plane: Fabric
spotultra_id: "224"
operation_id: BackgroundJobs_ScheduleExecute
capability: dataflows/dataflow-jobs/schedule-execute
method: POST
path: /v1/workspaces/{workspaceId}/dataflows/{dataflowId}/jobs/execute/schedules
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 224 — BackgroundJobs_ScheduleExecute

## Operation

POST `/v1/workspaces/{workspaceId}/dataflows/{dataflowId}/jobs/execute/schedules` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation creates a new recurring schedule that triggers an execute job for a dataflow. Instead of running the dataflow's query execution once on demand, it registers a plan — cron interval, daily, weekly, or monthly — that Fabric uses to launch execute jobs automatically going forward. A single dataflow can hold at most 20 such schedules.

The caller supplies whether the schedule starts enabled, and a configuration block describing when it fires: a start time, an end time, a local time zone, and a recurrence pattern (a fixed interval in minutes for cron schedules, specific times of day for daily schedules, weekdays for weekly schedules, or a day-of-month/ordinal-weekday pattern for monthly schedules). An optional block of fixed execution data can also be attached, defined by the execute job type.

This is a Preview capability: Microsoft states it is provided for evaluation and development purposes and is not recommended for production use, and its behavior may change based on feedback.

## What it returns or changes

On success (201 Created) the tenant gains a new schedule resource, returned as a DataflowSchedule object with its own schedule ID, enabled flag, creation timestamp, the configuration that was submitted, and an owner (the identity that created it). A Location header points at the new schedule. The `enabled` flag controls whether the schedule is currently active; the `configuration.type` (Cron, Daily, Weekly, or Monthly) determines how the recurrence is interpreted, and `startDateTime`/`endDateTime` bound the window in which it can fire — a start time already in the past triggers a job instantly.

## Who can call it and at what scope

Effects are scoped to the specific dataflow item and its workspace, not tenant-wide. The caller must hold a member role or higher on the workspace containing the dataflow, and must have access to all connections the dataflow uses. The required delegated scopes are Dataflow.Execute.All and Dataflow.ReadWrite.All. Only user identities are supported — service principals and managed identities are not supported for this operation.

## Limitations

Preview API: not recommended for production use and subject to change. A dataflow can hold a maximum of 20 schedules; exceeding that limit returns a ScheduleExceedsLimit error. The service enforces a rate limit, returning 429 with a Retry-After header when exceeded. Other documented failure cases are InsufficientPrivileges (caller lacks sufficient permissions to access the item) and ItemNotFound (the item ID was not found).
