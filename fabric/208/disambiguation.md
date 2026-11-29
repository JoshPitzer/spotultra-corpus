---
plane: Fabric
spotultra_id: "208"
operation_id: BackgroundJobs_ListExecuteSchedules
capability: data-factory/pipeline-schedules/list
method: GET
path: /v1/workspaces/{workspaceId}/dataPipelines/{dataPipelineId}/jobs/execute/schedules
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 208 — BackgroundJobs_ListExecuteSchedules

## Commonly confused with

### Fabric 209 — BackgroundJobs_ScheduleExecute

This operation lists existing schedules; sibling 209 creates a brand-new schedule on a dataflow.

Choose Fabric 209 when: you need to set up a new recurring trigger for a dataflow that doesn't have one yet.
Choose this operation when: you want to see the schedules that already exist on a pipeline, not create one.

### Fabric 210 — BackgroundJobs_DeleteExecuteSchedule

This operation lists all schedules on a pipeline; sibling 210 removes one specific schedule, identified by its ID, permanently.

Choose Fabric 210 when: you already know which schedule you want gone and want to remove it.
Choose this operation when: you want to see what schedules exist, not remove any of them.

### Fabric 211 — BackgroundJobs_GetExecuteSchedule

This operation returns every schedule on a pipeline; sibling 211 returns the full detail of just one schedule, identified by its ID.

Choose Fabric 211 when: you already have a specific schedule ID and want that one schedule's full detail.
Choose this operation when: you don't have a schedule ID yet, or you want the whole set at once.

### Fabric 212 — BackgroundJobs_UpdateExecuteSchedule

This operation only reads and returns existing schedules; sibling 212 changes the settings of one existing schedule, identified by its ID.

Choose Fabric 212 when: you want to change an existing schedule's timing, recurrence, or enabled state.
Choose this operation when: you're only viewing schedules, not changing any of them.
