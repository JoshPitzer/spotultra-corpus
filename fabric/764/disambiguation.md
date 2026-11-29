---
plane: Fabric
spotultra_id: "764"
operation_id: BackgroundJobs_GetExecuteSchedule
capability: data-factory/copy-job/get-execute-schedule
method: GET
path: /v1/workspaces/{workspaceId}/copyJobs/{copyJobId}/jobs/execute/schedules/{scheduleId}
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 764 — BackgroundJobs_GetExecuteSchedule

## Commonly confused with

### Fabric 763 — BackgroundJobs_ListExecuteSchedules

fabric/763 lists all schedules of the copy job; this operation returns one schedule by ID.

Choose Fabric 763 when: you need to find the schedule ID first or see all schedules.

### Fabric 798 — BackgroundJobs_UpdateExecuteSchedule

fabric/798 changes a schedule; this operation only reads it.

Choose Fabric 798 when: you want to change the timing or enabled state.

### Fabric 211 — BackgroundJobs_GetExecuteSchedule

fabric/211 has the same operation name but reads a schedule of a data pipeline.

Choose Fabric 211 when: the schedule belongs to a data pipeline.

### Fabric 374 — JobScheduler_GetItemSchedule

fabric/374 is the generic job scheduler read of a schedule for any item and job type; this operation is the copy job specific route.

Choose Fabric 374 when: you are working with a generic item ID and job type.
