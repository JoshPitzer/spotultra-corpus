---
plane: Fabric
spotultra_id: "209"
operation_id: BackgroundJobs_ScheduleExecute
capability: data-factory/pipeline-schedules/create
method: POST
path: /v1/workspaces/{workspaceId}/dataPipelines/{dataPipelineId}/jobs/execute/schedules
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 209 — BackgroundJobs_ScheduleExecute

## Use this when

- You want a data pipeline to run automatically on a recurring cadence instead of being triggered by hand every time.
- You need to set up a cron-style interval so a data pipeline refreshes every set number of minutes.
- You want a data pipeline to run daily, weekly, or monthly at specific times.
- You're setting up a new automation and the data pipeline doesn't have any schedule configured yet.
- You want to add another recurring trigger to a data pipeline that already has other schedules, as long as it stays under the 20-scheduler limit.
- You want the new schedule to start disabled so it's ready to enable later without running immediately.
