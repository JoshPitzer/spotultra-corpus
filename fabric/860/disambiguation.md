---
plane: Fabric
spotultra_id: "860"
operation_id: BackgroundJobs_ListCustomLivePoolSchedules
capability: spark/environment/list-custom-live-pool-schedules
method: GET
path: /v1/workspaces/{workspaceId}/environments/{environmentId}/jobs/runCustomLivePool/schedules
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 860 — BackgroundJobs_ListCustomLivePoolSchedules

## Commonly confused with

### Fabric 861 — BackgroundJobs_GetCustomLivePoolSchedule

fabric/861 returns one live pool schedule by its ID; this operation lists all of them.

Choose Fabric 861 when: you already have the schedule ID.

### Fabric 776 — PoolActivations_ListPoolActivations

fabric/776 lists the live pool activations that actually ran (their state, times and settings); this operation lists the schedules that start them.

Choose Fabric 776 when: you want activation history, not schedule definitions.

### Fabric 371 — JobScheduler_ListItemSchedules

fabric/371 is the generic job scheduler list for any item and job type named in the path; this operation is the environment route for the `runCustomLivePool` job.

Choose Fabric 371 when: you are working with a generic item ID and job type.

### Fabric 763 — BackgroundJobs_ListExecuteSchedules

fabric/763 lists the execute schedules of a copy job, not an environment's live pool schedules.

Choose Fabric 763 when: the schedules belong to a copy job.
