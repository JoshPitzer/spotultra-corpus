---
plane: Fabric
spotultra_id: "210"
operation_id: BackgroundJobs_DeleteExecuteSchedule
capability: data-factory/pipeline-schedules/delete
method: DELETE
path: /v1/workspaces/{workspaceId}/dataPipelines/{dataPipelineId}/jobs/execute/schedules/{scheduleId}
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 210 — BackgroundJobs_DeleteExecuteSchedule

## Use this when

- You want to stop a data pipeline from running automatically on its current schedule.
- A recurring pipeline trigger is no longer needed and should be permanently removed.
- You're cleaning up old or unused schedules that were created for a data pipeline.
- A schedule was misconfigured and needs to be removed so a corrected one can take its place.
- You're decommissioning a data pipeline's automation and want to make sure it no longer fires on its own.
- You know the exact schedule ID that should be removed and want to delete just that one schedule without touching any others on the same pipeline.
