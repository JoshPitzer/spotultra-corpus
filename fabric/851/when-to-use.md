---
plane: Fabric
spotultra_id: "851"
operation_id: BackgroundJobs_DeleteCustomLivePoolSchedule
capability: spark/environment/delete-custom-live-pool-schedule
method: DELETE
path: /v1/workspaces/{workspaceId}/environments/{environmentId}/jobs/runCustomLivePool/schedules/{scheduleId}
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 851 — BackgroundJobs_DeleteCustomLivePoolSchedule

## Use this when

- I want an environment's live pool to stop warming up on one of its recurring schedules for good.
- I created a test or duplicate live pool schedule on an environment and want to remove it.
- An environment has reached its limit of 20 live pool schedules and I need to free a slot (disabled schedules still exist and count).
- I am retiring an environment's pre-warmed Spark pool and want to clean up its schedules.
