---
plane: Fabric
spotultra_id: "211"
operation_id: BackgroundJobs_GetExecuteSchedule
capability: data-factory/pipeline-schedules/get
method: GET
path: /v1/workspaces/{workspaceId}/dataPipelines/{dataPipelineId}/jobs/execute/schedules/{scheduleId}
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 211 — BackgroundJobs_GetExecuteSchedule

## Commonly confused with

### Fabric 208 — BackgroundJobs_ListExecuteSchedules

Sibling 208 returns every execute schedule configured on a data pipeline rather than one schedule by ID.

Choose Fabric 208 when: you don't yet know a specific schedule's ID and want to see all schedules on the pipeline.
Choose this operation when: you already know the schedule's ID and want just that one schedule's details.

### Fabric 209 — BackgroundJobs_ScheduleExecute

Sibling 209 creates a brand-new execute schedule on a dataflow rather than reading an existing one.

Choose Fabric 209 when: you want to add a new recurring trigger.
Choose this operation when: you want to inspect a schedule that already exists.

### Fabric 210 — BackgroundJobs_DeleteExecuteSchedule

Sibling 210 removes an existing schedule rather than reading it.

Choose Fabric 210 when: you've decided a schedule should be removed entirely.
Choose this operation when: you just want to see the schedule's current settings, with nothing changed.

### Fabric 212 — BackgroundJobs_UpdateExecuteSchedule

Sibling 212 changes an existing schedule's settings rather than reading them.

Choose Fabric 212 when: you want to modify a schedule's timing, recurrence, or enabled state.
Choose this operation when: you only want to view the schedule's current configuration, not change it.
