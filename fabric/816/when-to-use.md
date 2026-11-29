---
plane: Fabric
spotultra_id: "816"
operation_id: BackgroundJobs_ScheduleExecute
capability: data-factory/copy-job/schedule-execute
method: POST
path: /v1/workspaces/{workspaceId}/copyJobs/{copyJobId}/jobs/execute/schedules
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 816 — BackgroundJobs_ScheduleExecute

## Use this when

- I want a copy job to run every night at a fixed time.
- I want a copy job to run every N minutes on a cron interval.
- I want a copy job to run only on certain weekdays or on a monthly pattern.
- I am setting up a new copy job and need its first recurring trigger.
