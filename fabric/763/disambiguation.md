---
plane: Fabric
spotultra_id: "763"
operation_id: BackgroundJobs_ListExecuteSchedules
capability: data-factory/copy-job/list-execute-schedules
method: GET
path: /v1/workspaces/{workspaceId}/copyJobs/{copyJobId}/jobs/execute/schedules
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 763 — BackgroundJobs_ListExecuteSchedules

## Commonly confused with

### Fabric 764 — BackgroundJobs_GetExecuteSchedule

fabric/764 returns one schedule by its ID; this operation lists all schedules of the copy job.

Choose Fabric 764 when: you already know the schedule ID.

### Fabric 761 — BackgroundJobs_ListExecuteJobInstances

fabric/761 lists the runs (job instances) of the copy job, not the schedules that trigger them.

Choose Fabric 761 when: you want run history rather than schedule configuration.

### Fabric 208 — BackgroundJobs_ListExecuteSchedules

fabric/208 has the same operation name but lists schedules of a data pipeline.

Choose Fabric 208 when: the schedules belong to a data pipeline.

### Fabric 371 — JobScheduler_ListItemSchedules

fabric/371 is the generic job scheduler list of schedules for any item and job type; this operation is the copy job specific route.

Choose Fabric 371 when: you are working with a generic item ID and job type.
