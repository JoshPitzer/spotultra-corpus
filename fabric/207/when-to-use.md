---
plane: Fabric
spotultra_id: "207"
operation_id: BackgroundJobs_GetExecuteJobInstance
capability: fabric-jobs/background-jobs/get-pipeline-instance
method: GET
path: /v1/workspaces/{workspaceId}/dataPipelines/{dataPipelineId}/jobs/execute/instances/{jobInstanceId}
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 207 — BackgroundJobs_GetExecuteJobInstance

## Use this when

- You already know the ID of a specific data pipeline job instance and want to check its current status.
- You want to find out whether a data pipeline run finished successfully, is still in progress, or failed.
- You need the start time and end time of one particular data pipeline execute job run.
- A data pipeline run failed and you want the failure details to understand what went wrong.
- You are polling after triggering a data pipeline run and need to know when it is safe to check again, honoring the wait time the service tells you.
- You want to know whether a specific run was triggered manually or by a schedule.
