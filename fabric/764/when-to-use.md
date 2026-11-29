---
plane: Fabric
spotultra_id: "764"
operation_id: BackgroundJobs_GetExecuteSchedule
capability: data-factory/copy-job/get-execute-schedule
method: GET
path: /v1/workspaces/{workspaceId}/copyJobs/{copyJobId}/jobs/execute/schedules/{scheduleId}
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 764 — BackgroundJobs_GetExecuteSchedule

## Use this when

- I have a copy job schedule ID and want its exact timing and time zone.
- I want to confirm a schedule change made with an update took effect.
- I need to know who owns a copy job schedule.
- I want to read a schedule's current settings before changing them.
