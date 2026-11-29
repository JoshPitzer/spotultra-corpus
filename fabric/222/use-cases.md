---
plane: Fabric
spotultra_id: "222"
operation_id: BackgroundJobs_ScheduleApplyChanges
capability: dataflows/dataflow-jobs/schedule-apply-changes
method: POST
path: /v1/workspaces/{workspaceId}/dataflows/{dataflowId}/jobs/applyChanges/schedules
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 222 — BackgroundJobs_ScheduleApplyChanges

## 1. Keeping a source-tracking dataflow current every night

A dataflow ingests daily order data and only needs to pick up new or changed rows since the last run. Rather than someone remembering to trigger it, this operation sets up a daily recurrence so the apply-changes job runs on its own each night and the dataflow's output stays fresh for downstream reports.

## 2. Running a short-interval sync throughout the business day

A dataflow feeds a near-real-time dashboard and needs to reflect source changes every few minutes during working hours. This operation registers a cron-style schedule with a short interval and a defined start and end time, so the apply-changes job fires repeatedly across the day without manual intervention.

## 3. Pre-registering a schedule before it's needed

A team is preparing a new dataflow ahead of a rollout and wants the recurring apply-changes cadence defined in advance, but not yet active. This operation creates the schedule with `enabled` set to false, so it exists and is ready to switch on when the rollout goes live.
