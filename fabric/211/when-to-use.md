---
plane: Fabric
spotultra_id: "211"
operation_id: BackgroundJobs_GetExecuteSchedule
capability: data-factory/pipeline-schedules/get
method: GET
path: /v1/workspaces/{workspaceId}/dataPipelines/{dataPipelineId}/jobs/execute/schedules/{scheduleId}
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 211 — BackgroundJobs_GetExecuteSchedule

## Use this when

- You want to check exactly when a data pipeline is set to run next.
- You need to confirm whether a specific pipeline schedule is currently enabled or disabled.
- You want to see who created or last modified a pipeline's schedule.
- You're troubleshooting a pipeline that ran (or didn't run) and want to inspect its schedule's recurrence details.
- You need the current configuration of a schedule before deciding whether it should be changed.
- You already have a schedule's ID and want its full details in one lookup.
