---
plane: Fabric
spotultra_id: "224"
operation_id: BackgroundJobs_ScheduleExecute
capability: dataflows/dataflow-jobs/schedule-execute
method: POST
path: /v1/workspaces/{workspaceId}/dataflows/{dataflowId}/jobs/execute/schedules
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 224 — BackgroundJobs_ScheduleExecute

## Commonly confused with

### Fabric 221 — BackgroundJobs_RunOnDemandApplyChanges

The distinguishing rule is recurring versus one-time, and apply-changes versus execute: this operation registers a recurring execute schedule, while the sibling triggers a single apply-changes job immediately.

Choose Fabric 221 when: you need to apply the dataflow's pending changes right now, as a one-time on-demand job.
Choose this operation when: you want the dataflow's execute job to run automatically on a recurring schedule going forward.

### Fabric 222 — BackgroundJobs_ScheduleApplyChanges

The distinguishing rule is apply-changes versus execute: both operations register a recurring schedule, but this one schedules execute jobs while the sibling schedules apply-changes jobs.

Choose Fabric 222 when: you want the dataflow's pending changes applied automatically on a recurring schedule.
Choose this operation when: you want the dataflow's query execution run automatically on a recurring schedule.

### Fabric 223 — BackgroundJobs_RunOnDemandExecute

The distinguishing rule is recurring versus one-time: this operation registers a recurring execute schedule, while the sibling triggers a single execute job immediately.

Choose Fabric 223 when: you need the dataflow's queries executed right now, as a one-time on-demand job.
Choose this operation when: you want the dataflow's queries executed automatically on a recurring schedule going forward.
