---
plane: Fabric
spotultra_id: "222"
operation_id: BackgroundJobs_ScheduleApplyChanges
capability: dataflows/dataflow-jobs/schedule-apply-changes
method: POST
path: /v1/workspaces/{workspaceId}/dataflows/{dataflowId}/jobs/applyChanges/schedules
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 222 — BackgroundJobs_ScheduleApplyChanges

## Use this when

- You want a dataflow to pick up incremental source changes automatically on a recurring basis, without someone triggering each run by hand.
- You need to set up a nightly, weekly, or monthly cadence for keeping a dataflow's data current.
- You're establishing a cron-style interval (for example, every 10 minutes) so a dataflow stays synchronized with its source throughout the day.
- You want the schedule registered but temporarily switched off, so it's ready to activate later without triggering runs yet.
- You need the new schedule's identifier and creation details back so you can reference or manage it going forward.
- You're setting a defined start and end window, in a specific time zone, for how long the recurring apply-changes runs should continue.
