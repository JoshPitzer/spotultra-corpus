---
plane: Fabric
spotultra_id: "197"
operation_id: BackgroundJobs_ScheduleDataBuildToolJob
capability: data-factory/data-build-tool-job/create-schedule
method: POST
path: /v1/workspaces/{workspaceId}/dataBuildToolJobs/{dataBuildToolJobId}/jobs/execute/schedules
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 197 — BackgroundJobs_ScheduleDataBuildToolJob

## Use this when

- You want a dbt job to run automatically every day, week, or month instead of being triggered by hand each time.
- You need a dbt job to re-run at a fixed interval, such as every few hours, using a cron-style schedule.
- You're setting up a recurring data-refresh cadence for a DataBuildToolJob tied to when new source data arrives.
- You want to add another schedule to a dbt job that already has one, up to the allowed limit.
- You want to create a new recurring run plan for a dbt job but keep it disabled until you're ready to turn it on.
