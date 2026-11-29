---
plane: Fabric
spotultra_id: "212"
operation_id: BackgroundJobs_UpdateExecuteSchedule
capability: data-factory/pipeline-schedules/update
method: PATCH
path: /v1/workspaces/{workspaceId}/dataPipelines/{dataPipelineId}/jobs/execute/schedules/{scheduleId}
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 212 — BackgroundJobs_UpdateExecuteSchedule

## Use this when

- A pipeline's run time needs to move to a different hour, day, or time zone.
- A recurring pipeline schedule needs its cadence changed — for example switching from a fixed interval to specific weekdays, or adjusting how often it repeats each month.
- A schedule needs to be temporarily switched off without deleting it, so it can be turned back on later.
- A previously disabled schedule needs to be re-enabled with the same or adjusted timing.
- A schedule's end date needs to be extended or shortened.
- The time slots or weekdays a pipeline runs on need to be corrected after being set up incorrectly.
