---
plane: Fabric
spotultra_id: "763"
operation_id: BackgroundJobs_ListExecuteSchedules
capability: data-factory/copy-job/list-execute-schedules
method: GET
path: /v1/workspaces/{workspaceId}/copyJobs/{copyJobId}/jobs/execute/schedules
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 763 — BackgroundJobs_ListExecuteSchedules

## Use this when

- I want to see every recurring schedule configured on a copy job.
- I need a schedule ID so I can read, change or delete that schedule.
- I want to check which copy job schedules are disabled.
- I am checking how many schedules a copy job has before adding another one.
