---
plane: Fabric
spotultra_id: "210"
operation_id: BackgroundJobs_DeleteExecuteSchedule
capability: data-factory/pipeline-schedules/delete
method: DELETE
path: /v1/workspaces/{workspaceId}/dataPipelines/{dataPipelineId}/jobs/execute/schedules/{scheduleId}
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 210 — BackgroundJobs_DeleteExecuteSchedule

## Commonly confused with

### Fabric 208 — BackgroundJobs_ListExecuteSchedules

Sibling 208 reads the full set of execute schedules for a data pipeline rather than removing any of them.

Choose Fabric 208 when: you want to see every execute schedule currently configured on a data pipeline.
Choose this operation when: you already know which schedule to remove and want it deleted.

### Fabric 209 — BackgroundJobs_ScheduleExecute

Sibling 209 adds a brand-new execute schedule to a dataflow rather than removing an existing one.

Choose Fabric 209 when: you want to set up a new recurring trigger for a dataflow.
Choose this operation when: you want an existing schedule taken off a data pipeline, not a new one added.

### Fabric 211 — BackgroundJobs_GetExecuteSchedule

Sibling 211 retrieves the details of one existing schedule without changing anything.

Choose Fabric 211 when: you want to inspect a schedule's configuration, such as its recurrence or owner, before deciding what to do with it.
Choose this operation when: you've already decided the schedule should be removed.

### Fabric 212 — BackgroundJobs_UpdateExecuteSchedule

Sibling 212 modifies an existing schedule's settings in place, keeping the schedule itself.

Choose Fabric 212 when: you want to change a schedule's timing or enabled state but keep it running.
Choose this operation when: the schedule should be gone entirely, not adjusted.
