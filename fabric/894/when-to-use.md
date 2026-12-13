---
plane: Fabric
spotultra_id: "894"
operation_id: BackgroundJobs_CreateCustomLivePoolSchedule
capability: spark/environment/create-custom-live-pool-schedule
method: POST
path: /v1/workspaces/{workspaceId}/environments/{environmentId}/jobs/runCustomLivePool/schedules
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 894 — BackgroundJobs_CreateCustomLivePoolSchedule

## Use this when

- I want an environment's Spark live pool to warm up automatically before working hours.
- I want pre-warmed Spark clusters only on certain weekdays or at a fixed interval.
- I tested a live pool on demand and now want it on a recurring schedule.
- I am setting up several warm-up windows for an environment, one schedule each.
