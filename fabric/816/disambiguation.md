---
plane: Fabric
spotultra_id: "816"
operation_id: BackgroundJobs_ScheduleExecute
capability: data-factory/copy-job/schedule-execute
method: POST
path: /v1/workspaces/{workspaceId}/copyJobs/{copyJobId}/jobs/execute/schedules
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 816 — BackgroundJobs_ScheduleExecute

## Commonly confused with

### Fabric 798 — BackgroundJobs_UpdateExecuteSchedule

fabric/798 changes a schedule that already exists; this operation adds a new one.

Choose Fabric 798 when: the copy job already has the schedule and only its timing or enabled state should change.

### Fabric 815 — BackgroundJobs_RunOnDemandExecute

fabric/815 runs the copy job once right now; this operation sets up future runs.

Choose Fabric 815 when: you want a single immediate run.

### Fabric 197 — BackgroundJobs_ScheduleDataBuildToolJob

fabric/197 creates an execute schedule for a dbt job, not a copy job.

Choose Fabric 197 when: the item to schedule is a dbt job.

### Fabric 209 — BackgroundJobs_ScheduleExecute

fabric/209 has the same operation name but schedules a data pipeline.

Choose Fabric 209 when: the item to schedule is a data pipeline.

### Fabric 372 — JobScheduler_CreateItemSchedule

fabric/372 is the generic job scheduler create for any item and job type; this operation is the copy job specific route.

Choose Fabric 372 when: you are working with a generic item ID and job type.
