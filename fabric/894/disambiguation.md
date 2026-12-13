---
plane: Fabric
spotultra_id: "894"
operation_id: BackgroundJobs_CreateCustomLivePoolSchedule
capability: spark/environment/create-custom-live-pool-schedule
method: POST
path: /v1/workspaces/{workspaceId}/environments/{environmentId}/jobs/runCustomLivePool/schedules
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 894 — BackgroundJobs_CreateCustomLivePoolSchedule

## Commonly confused with

### Fabric 893 — BackgroundJobs_RunOnDemandCustomLivePool

fabric/893 warms the live pool once, immediately; this operation sets up a recurring schedule.

Choose Fabric 893 when: the pool should warm right now, once.

### Fabric 884 — BackgroundJobs_UpdateCustomLivePoolSchedule

fabric/884 changes or disables an existing live pool schedule; this operation adds a new one.

Choose Fabric 884 when: a schedule already exists and only its timing or state should change.

### Fabric 372 — JobScheduler_CreateItemSchedule

fabric/372 is the generic job scheduler create for any item and job type named in the path; this operation is the environment route for the `runCustomLivePool` job.

Choose Fabric 372 when: you are working with a generic item ID and job type.

### Fabric 417 — BackgroundJobs_CreateRefreshMaterializedLakeViewsSchedule

fabric/417 creates a lakehouse schedule that refreshes materialized lake views.

Choose Fabric 417 when: the schedule is for a lakehouse's materialized lake views.

### Fabric 816 — BackgroundJobs_ScheduleExecute

fabric/816 creates an execute schedule for a copy job.

Choose Fabric 816 when: the schedule is for a copy job.
