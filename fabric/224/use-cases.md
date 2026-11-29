---
plane: Fabric
spotultra_id: "224"
operation_id: BackgroundJobs_ScheduleExecute
capability: dataflows/dataflow-jobs/schedule-execute
method: POST
path: /v1/workspaces/{workspaceId}/dataflows/{dataflowId}/jobs/execute/schedules
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 224 — BackgroundJobs_ScheduleExecute

## 1. Nightly data refresh

A workspace member owns a dataflow that pulls data from source systems into Fabric, and wants the results kept current every night without anyone remembering to trigger it. They register a daily schedule with a fixed time, so the dataflow's execute job runs automatically each night going forward.

## 2. Frequent short-interval refresh during a rollout

A team is piloting a new dataflow and wants it to re-run every 30 minutes for the next two weeks while they validate the output, then stop automatically. They register a cron-style schedule with a 30-minute interval and an end date two weeks out, so the recurring runs stop on their own once the window closes.

## 3. Weekday-only business reporting cadence

A workspace member wants a dataflow that feeds a weekly business report to execute only on the weekdays leading up to the report, not on weekends. They register a weekly schedule naming the specific weekdays and time slots, so the dataflow's execute job fires automatically only on those days.
