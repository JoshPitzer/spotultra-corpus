---
plane: Fabric
spotultra_id: "221"
operation_id: BackgroundJobs_RunOnDemandApplyChanges
capability: dataflows/dataflow-jobs/run-apply-changes
method: POST
path: /v1/workspaces/{workspaceId}/dataflows/{dataflowId}/jobs/applyChanges/instances
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 221 — BackgroundJobs_RunOnDemandApplyChanges

## Commonly confused with

### Fabric 222 — BackgroundJobs_ScheduleApplyChanges

This sibling sets up a recurring schedule for the apply-changes job on the dataflow, rather than triggering the job a single time immediately.

Choose Fabric 222 when: the goal is to have apply-changes run automatically on a recurring cadence, without a person triggering each run.
Choose this operation when: the goal is to apply the dataflow's pending changes immediately, one time, right now.

### Fabric 223 — BackgroundJobs_RunOnDemandExecute

This sibling triggers an on-demand execute job — a full run of the dataflow — rather than an apply-changes job.

Choose Fabric 223 when: the goal is to run the dataflow's full execution/refresh immediately, one time.
Choose this operation when: the goal is to apply the dataflow's authoring changes immediately, one time, without necessarily executing a full data run.

### Fabric 224 — BackgroundJobs_ScheduleExecute

This sibling sets up a recurring schedule for the execute job on the dataflow, rather than triggering an apply-changes job a single time immediately.

Choose Fabric 224 when: the goal is to have the dataflow's full execution run automatically on a recurring cadence.
Choose this operation when: the goal is to apply the dataflow's pending changes immediately, one time, right now.
