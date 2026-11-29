---
plane: Fabric
spotultra_id: "205"
operation_id: BackgroundJobs_ListExecuteJobInstances
capability: fabric-jobs/background-jobs/list-pipeline-instances
method: GET
path: /v1/workspaces/{workspaceId}/dataPipelines/{dataPipelineId}/jobs/execute/instances
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 205 — BackgroundJobs_ListExecuteJobInstances

## Use this when

- You want to see the run history of a specific data pipeline — every execute job it has had, not just the latest one.
- You need to check whether a data pipeline's runs are succeeding or failing over time.
- You want to find how long a pipeline's runs typically take by comparing start and end times across recent instances.
- You need to tell which of a pipeline's past runs were triggered manually versus by a schedule.
- You are building a monitoring or reporting view that lists all recent job runs for a pipeline, including ones still in progress.
- You want to page through a long run history for a pipeline that runs frequently.
- You need the failure reason recorded for one or more of a pipeline's past runs, and want to scan the full instance list rather than a single run.
