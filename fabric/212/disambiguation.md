---
plane: Fabric
spotultra_id: "212"
operation_id: BackgroundJobs_UpdateExecuteSchedule
capability: data-factory/pipeline-schedules/update
method: PATCH
path: /v1/workspaces/{workspaceId}/dataPipelines/{dataPipelineId}/jobs/execute/schedules/{scheduleId}
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 212 — BackgroundJobs_UpdateExecuteSchedule

## Commonly confused with

### Fabric 208 — BackgroundJobs_ListExecuteSchedules

This sibling only reads: it returns every execute schedule configured for a data pipeline, with no ID for a single schedule required and nothing changed.

Choose Fabric 208 when: the need is to see all schedules currently configured on a pipeline, or find a schedule's ID before acting on it.
Choose this operation when: the schedule's ID is already known and its enabled state or timing configuration needs to change.

### Fabric 209 — BackgroundJobs_ScheduleExecute

This sibling creates a brand-new schedule for a pipeline; it does not touch any existing schedule and does not take a `scheduleId`.

Choose Fabric 209 when: a pipeline needs an additional schedule that doesn't exist yet (up to the per-pipeline schedule limit).
Choose this operation when: an existing schedule, identified by its ID, needs its settings changed.

### Fabric 210 — BackgroundJobs_DeleteExecuteSchedule

This sibling permanently removes a schedule by ID; nothing about its timing or enabled state is preserved afterward.

Choose Fabric 210 when: a schedule is no longer needed at all and should be removed.
Choose this operation when: the schedule should keep existing but with different timing, recurrence, or enabled state.

### Fabric 211 — BackgroundJobs_GetExecuteSchedule

This sibling only reads a single schedule's current settings by ID; it changes nothing.

Choose Fabric 211 when: the current configuration of one specific schedule needs to be checked or confirmed.
Choose this operation when: that schedule's configuration or enabled state needs to be changed.
