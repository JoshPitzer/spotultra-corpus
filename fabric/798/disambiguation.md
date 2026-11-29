---
plane: Fabric
spotultra_id: "798"
operation_id: BackgroundJobs_UpdateExecuteSchedule
capability: data-factory/copy-job/update-execute-schedule
method: PATCH
path: /v1/workspaces/{workspaceId}/copyJobs/{copyJobId}/jobs/execute/schedules/{scheduleId}
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 798 — BackgroundJobs_UpdateExecuteSchedule

## Commonly confused with

### Fabric 816 — BackgroundJobs_ScheduleExecute

fabric/816 creates a new schedule on the copy job; this operation changes one that already exists.

Choose Fabric 816 when: the copy job has no schedule with the timing you want and you need to add one.

### Fabric 736 — BackgroundJobs_DeleteExecuteSchedule

fabric/736 removes the schedule; this operation keeps it and changes or disables it.

Choose Fabric 736 when: the schedule should be gone for good.

### Fabric 212 — BackgroundJobs_UpdateExecuteSchedule

fabric/212 has the same operation name but updates a schedule of a data pipeline.

Choose Fabric 212 when: the schedule belongs to a data pipeline.

### Fabric 375 — JobScheduler_UpdateItemSchedule

fabric/375 is the generic job scheduler update for any item and job type; this operation is the copy job specific route.

Choose Fabric 375 when: you are working with a generic item ID and job type.
