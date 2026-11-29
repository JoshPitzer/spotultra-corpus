---
plane: Fabric
spotultra_id: "208"
operation_id: BackgroundJobs_ListExecuteSchedules
capability: data-factory/pipeline-schedules/list
method: GET
path: /v1/workspaces/{workspaceId}/dataPipelines/{dataPipelineId}/jobs/execute/schedules
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 208 — BackgroundJobs_ListExecuteSchedules

## Use this when

- You want to see every recurring schedule currently set up to run a specific data pipeline.
- You need to check whether a pipeline has any automated triggers at all before assuming it only runs manually.
- You're auditing a pipeline's automation and want to know which schedules are enabled versus disabled.
- You need the schedule IDs for a pipeline so you can reference a specific one later.
- You want to see who created or last modified each of a pipeline's schedules.
- You're reviewing the recurrence pattern — cron interval, or daily/weekly/monthly timing — configured on a pipeline's schedules.
- You're working through a large set of schedules and need to page through results rather than pull them all at once.
