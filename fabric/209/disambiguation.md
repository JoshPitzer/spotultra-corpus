---
plane: Fabric
spotultra_id: "209"
operation_id: BackgroundJobs_ScheduleExecute
capability: data-factory/pipeline-schedules/create
method: POST
path: /v1/workspaces/{workspaceId}/dataPipelines/{dataPipelineId}/jobs/execute/schedules
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 209 — BackgroundJobs_ScheduleExecute

## Commonly confused with

### Fabric 208 — BackgroundJobs_ListExecuteSchedules

This operation creates a brand-new schedule; sibling 208 only lists the schedules that already exist on a data pipeline, without creating anything.

Choose Fabric 208 when: you want to see what schedules already exist, not add a new one.
Choose this operation when: you're setting up a new recurring trigger that doesn't exist yet.

### Fabric 210 — BackgroundJobs_DeleteExecuteSchedule

This operation adds a new schedule; sibling 210 permanently removes one existing schedule, identified by its ID.

Choose Fabric 210 when: you want to stop an existing schedule from ever running again by removing it.
Choose this operation when: you're adding a new recurring trigger, not removing one.

### Fabric 211 — BackgroundJobs_GetExecuteSchedule

This operation creates a new schedule; sibling 211 only retrieves the full detail of one existing schedule, identified by its ID, without changing anything.

Choose Fabric 211 when: you already have a schedule ID and want to see its current configuration.
Choose this operation when: no schedule exists yet for what you want to automate and you need to create one.

### Fabric 212 — BackgroundJobs_UpdateExecuteSchedule

This operation creates a brand-new schedule; sibling 212 changes the settings of an existing schedule, identified by its ID, rather than creating a new one.

Choose Fabric 212 when: a schedule already exists and you want to change its timing, recurrence, or enabled state.
Choose this operation when: no schedule exists yet and you need to create the first one.
