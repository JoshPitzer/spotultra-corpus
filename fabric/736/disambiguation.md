---
plane: Fabric
spotultra_id: "736"
operation_id: BackgroundJobs_DeleteExecuteSchedule
capability: data-factory/copy-job/delete-execute-schedule
method: DELETE
path: /v1/workspaces/{workspaceId}/copyJobs/{copyJobId}/jobs/execute/schedules/{scheduleId}
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 736 — BackgroundJobs_DeleteExecuteSchedule

## Commonly confused with

### Fabric 798 — BackgroundJobs_UpdateExecuteSchedule

fabric/798 changes an existing copy job schedule and can disable it with `enabled` set to false while keeping it; this operation removes the schedule entirely.

Choose Fabric 798 when: the schedule should stay on the copy job but be paused or retimed.

### Fabric 210 — BackgroundJobs_DeleteExecuteSchedule

fabric/210 has the same operation name but deletes an execute schedule of a data pipeline, not of a copy job; the item type in the path is what differs.

Choose Fabric 210 when: the schedule belongs to a data pipeline.

### Fabric 373 — JobScheduler_DeleteItemSchedule

fabric/373 is the generic job scheduler delete that works on any item and job type named in the path; this operation is the copy job specific route for the execute job.

Choose Fabric 373 when: you are working with a generic item ID and job type rather than the copy job routes.

### Fabric 169 — Items_DeleteCopyJob

fabric/169 deletes the whole copy job item; this operation only removes one of its schedules and leaves the copy job in place.

Choose Fabric 169 when: the copy job itself should be deleted.
