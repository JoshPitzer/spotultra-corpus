---
plane: Fabric
spotultra_id: "861"
operation_id: BackgroundJobs_GetCustomLivePoolSchedule
capability: spark/environment/get-custom-live-pool-schedule
method: GET
path: /v1/workspaces/{workspaceId}/environments/{environmentId}/jobs/runCustomLivePool/schedules/{scheduleId}
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 861 — BackgroundJobs_GetCustomLivePoolSchedule

## Commonly confused with

### Fabric 860 — BackgroundJobs_ListCustomLivePoolSchedules

fabric/860 lists every live pool schedule of the environment; this operation returns one schedule by ID.

Choose Fabric 860 when: you do not know the schedule ID yet.

### Fabric 777 — PoolActivations_GetPoolActivation

fabric/777 returns one live pool activation (a run) with its diagnostics; this operation returns a schedule that starts runs.

Choose Fabric 777 when: you want what happened in a particular activation.

### Fabric 374 — JobScheduler_GetItemSchedule

fabric/374 is the generic job scheduler get for any item and job type named in the path; this operation is the environment route for the `runCustomLivePool` job.

Choose Fabric 374 when: you are working with a generic item ID and job type.

### Fabric 764 — BackgroundJobs_GetExecuteSchedule

fabric/764 returns an execute schedule of a copy job, not an environment's live pool schedule.

Choose Fabric 764 when: the schedule belongs to a copy job.
