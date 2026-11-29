---
plane: Fabric
spotultra_id: "798"
operation_id: BackgroundJobs_UpdateExecuteSchedule
capability: data-factory/copy-job/update-execute-schedule
method: PATCH
path: /v1/workspaces/{workspaceId}/copyJobs/{copyJobId}/jobs/execute/schedules/{scheduleId}
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 798 — BackgroundJobs_UpdateExecuteSchedule

## Use this when

- I want to move a copy job's scheduled run to a different time or day.
- I want to pause a copy job schedule by setting it to disabled, keeping it for later.
- I want to switch a copy job schedule from daily to weekly or to a cron interval.
- I need to extend a copy job schedule's end date.
