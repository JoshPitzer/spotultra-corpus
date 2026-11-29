---
plane: Fabric
spotultra_id: "761"
operation_id: BackgroundJobs_ListExecuteJobInstances
capability: data-factory/copy-job/list-execute-instances
method: GET
path: /v1/workspaces/{workspaceId}/copyJobs/{copyJobId}/jobs/execute/instances
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 761 — BackgroundJobs_ListExecuteJobInstances

## Use this when

- I want to see the run history of a copy job, both scheduled and on-demand runs.
- I need to find the job instance ID of a recent copy job run to inspect it in detail.
- I want to check whether any copy job run is still in progress before starting another one.
- I am building a report of failed copy job runs over the past days.
