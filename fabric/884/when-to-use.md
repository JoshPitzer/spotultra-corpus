---
plane: Fabric
spotultra_id: "884"
operation_id: BackgroundJobs_UpdateCustomLivePoolSchedule
capability: spark/environment/update-custom-live-pool-schedule
method: PATCH
path: /v1/workspaces/{workspaceId}/environments/{environmentId}/jobs/runCustomLivePool/schedules/{scheduleId}
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 884 — BackgroundJobs_UpdateCustomLivePoolSchedule

## Use this when

- I want to pause an environment's live pool schedule without deleting it.
- I want to move the time an environment's Spark live pool warms up, or change the days it runs.
- I want to re-enable a live pool schedule that was disabled.
- I want to extend or shorten the date range a live pool schedule is active.
