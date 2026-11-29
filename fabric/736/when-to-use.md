---
plane: Fabric
spotultra_id: "736"
operation_id: BackgroundJobs_DeleteExecuteSchedule
capability: data-factory/copy-job/delete-execute-schedule
method: DELETE
path: /v1/workspaces/{workspaceId}/copyJobs/{copyJobId}/jobs/execute/schedules/{scheduleId}
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 736 — BackgroundJobs_DeleteExecuteSchedule

## Use this when

- I want a copy job to stop running on one of its recurring schedules for good, not just pause it.
- I created a duplicate or test schedule on a copy job and want to remove it.
- A copy job is close to the per-item schedule limit and I need to free a slot by removing an unused schedule (disabled schedules still count).
- I am retiring a copy job's nightly trigger and want to clean up the schedule before deleting or reworking the item.
