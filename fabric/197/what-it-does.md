---
plane: Fabric
spotultra_id: "197"
operation_id: BackgroundJobs_ScheduleDataBuildToolJob
capability: data-factory/data-build-tool-job/create-schedule
method: POST
path: /v1/workspaces/{workspaceId}/dataBuildToolJobs/{dataBuildToolJobId}/jobs/execute/schedules
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 197 — BackgroundJobs_ScheduleDataBuildToolJob

## Operation

POST `/v1/workspaces/{workspaceId}/dataBuildToolJobs/{dataBuildToolJobId}/jobs/execute/schedules` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation creates a new recurring execute schedule for a specific DataBuildToolJob, so the dbt job runs automatically according to a cadence the caller defines, rather than only on demand. The caller identifies the target job by its workspace ID and item ID, and supplies a schedule configuration.

The schedule's configuration takes one of four shapes: Cron (a repeating interval in minutes), Daily (specific times each day), Weekly (specific weekdays and times), or Monthly (a day-of-month or ordinal weekday, with a recurrence interval and times). Every configuration includes a start time, an end time, and a time zone. The `enabled` flag controls whether the new schedule is active immediately or created in a disabled state.

## What it returns or changes

This is a write operation: it adds a new schedule to the specified DataBuildToolJob's set of execute schedules, causing the job to run automatically going forward per that schedule (when enabled). On success (201) it returns the created `DataBuildToolJobExecuteSchedule` object — its schedule ID, enabled state, created timestamp, configuration, and owner — along with a `Location` header pointing to the new schedule's URL.

## Who can call it and at what scope

The effect is scoped to the single named DataBuildToolJob item — it adds a schedule to that item only, not tenant-wide or to other jobs. The caller must have a *member* or higher workspace role. The required delegated scopes are Item.Execute.All and Item.ReadWrite.All. Supported identities are Microsoft Entra users, service principals, and managed identities.

## Limitations

DataBuildToolJob is currently in Preview. A single DataBuildToolJob can have a maximum of 20 schedules; exceeding that returns ScheduleExceedsLimit. The endpoint is subject to the service's rate limit, returning a 429 with a `Retry-After` header when exceeded. The call also fails with InsufficientPrivileges if the caller lacks sufficient permissions, or ItemNotFound if the item doesn't exist.
