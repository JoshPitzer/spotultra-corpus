---
plane: Fabric
spotultra_id: "223"
operation_id: BackgroundJobs_RunOnDemandExecute
capability: dataflows/dataflow-jobs/run-execute
method: POST
path: /v1/workspaces/{workspaceId}/dataflows/{dataflowId}/jobs/execute/instances
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 223 — BackgroundJobs_RunOnDemandExecute

## Commonly confused with

### Fabric 221 — BackgroundJobs_RunOnDemandApplyChanges

The distinguishing rule is which job type runs on demand: apply-changes versus execute.

Choose Fabric 221 when: the goal is to apply the dataflow's pending changes right now, without also running its queries to refresh data.
Choose this operation when: the goal is to run the dataflow's queries and refresh its output data right now.

### Fabric 222 — BackgroundJobs_ScheduleApplyChanges

The distinguishing rule is on-demand versus scheduled, and apply-changes versus execute.

Choose Fabric 222 when: the goal is to set up a recurring schedule that applies the dataflow's pending changes automatically, not to run anything immediately.
Choose this operation when: the goal is to run an execute job immediately, a single time, rather than schedule recurring apply-changes runs.

### Fabric 224 — BackgroundJobs_ScheduleExecute

The distinguishing rule is on-demand versus scheduled, for the same job type (execute).

Choose Fabric 224 when: the goal is to set up a recurring schedule so the dataflow executes automatically on a cadence, not to run it once right now.
Choose this operation when: the goal is a single immediate execute run, not a recurring schedule.
