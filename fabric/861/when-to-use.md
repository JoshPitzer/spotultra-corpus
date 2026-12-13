---
plane: Fabric
spotultra_id: "861"
operation_id: BackgroundJobs_GetCustomLivePoolSchedule
capability: spark/environment/get-custom-live-pool-schedule
method: GET
path: /v1/workspaces/{workspaceId}/environments/{environmentId}/jobs/runCustomLivePool/schedules/{scheduleId}
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 861 — BackgroundJobs_GetCustomLivePoolSchedule

## Use this when

- I have a live pool schedule ID and want to see its timing, time zone and whether it is enabled.
- I want to confirm a schedule change made with fabric/884 took effect.
- I need to know who created or last changed a live pool schedule.
- I want the full `configuration` of a schedule before sending an update, which needs the complete configuration.
