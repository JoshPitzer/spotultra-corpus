---
plane: Fabric
spotultra_id: "884"
operation_id: BackgroundJobs_UpdateCustomLivePoolSchedule
capability: spark/environment/update-custom-live-pool-schedule
method: PATCH
path: /v1/workspaces/{workspaceId}/environments/{environmentId}/jobs/runCustomLivePool/schedules/{scheduleId}
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 884 — BackgroundJobs_UpdateCustomLivePoolSchedule

## Commonly confused with

### Fabric 894 — BackgroundJobs_CreateCustomLivePoolSchedule

fabric/894 adds a new live pool schedule; this operation changes one that exists.

Choose Fabric 894 when: the environment needs an additional schedule.

### Fabric 851 — BackgroundJobs_DeleteCustomLivePoolSchedule

fabric/851 removes a live pool schedule entirely; this operation keeps it and changes or disables it.

Choose Fabric 851 when: the schedule should no longer exist.

### Fabric 375 — JobScheduler_UpdateItemSchedule

fabric/375 is the generic job scheduler update for any item and job type named in the path; this operation is the environment route for the `runCustomLivePool` job.

Choose Fabric 375 when: you are working with a generic item ID and job type.

### Fabric 419 — BackgroundJobs_UpdateRefreshMaterializedLakeViewsSchedule

fabric/419 updates a lakehouse schedule that refreshes materialized lake views, not an environment's live pool schedule.

Choose Fabric 419 when: the schedule belongs to a lakehouse.

### Fabric 798 — BackgroundJobs_UpdateExecuteSchedule

fabric/798 updates an execute schedule of a copy job.

Choose Fabric 798 when: the schedule belongs to a copy job.
