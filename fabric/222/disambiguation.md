---
plane: Fabric
spotultra_id: "222"
operation_id: BackgroundJobs_ScheduleApplyChanges
capability: dataflows/dataflow-jobs/schedule-apply-changes
method: POST
path: /v1/workspaces/{workspaceId}/dataflows/{dataflowId}/jobs/applyChanges/schedules
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 222 — BackgroundJobs_ScheduleApplyChanges

## Commonly confused with

### Fabric 221 — BackgroundJobs_RunOnDemandApplyChanges

The distinguishing rule is immediate versus recurring: one triggers a single apply-changes run right now, the other registers a schedule that triggers apply-changes runs repeatedly in the future.

Choose Fabric 221 when: an apply-changes run needs to happen immediately, once, without waiting for a recurrence.
Choose this operation when: apply-changes runs should happen automatically and repeatedly according to a defined recurrence pattern.

### Fabric 223 — BackgroundJobs_RunOnDemandExecute

The distinguishing rule is which job type is scheduled versus triggered immediately, and immediate versus recurring: one triggers a single full execute run right now, the other registers a recurring schedule for the apply-changes job type.

Choose Fabric 223 when: a full dataflow execute run needs to happen immediately, once, without waiting for a recurrence.
Choose this operation when: apply-changes runs should happen automatically and repeatedly according to a defined recurrence pattern.

### Fabric 224 — BackgroundJobs_ScheduleExecute

The distinguishing rule is which job type the recurring schedule triggers: apply-changes versus a full execute run.

Choose Fabric 224 when: the recurring schedule should trigger a full dataflow execute run rather than an incremental apply-changes run.
Choose this operation when: the recurring schedule should trigger an incremental apply-changes run rather than a full execute run.
