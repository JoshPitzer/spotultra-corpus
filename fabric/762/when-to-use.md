---
plane: Fabric
spotultra_id: "762"
operation_id: BackgroundJobs_GetExecuteJobInstance
capability: data-factory/copy-job/get-execute-instance
method: GET
path: /v1/workspaces/{workspaceId}/copyJobs/{copyJobId}/jobs/execute/instances/{jobInstanceId}
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 762 — BackgroundJobs_GetExecuteJobInstance

## Use this when

- I started a copy job run and want to poll it until it completes or fails.
- I have a job instance ID from a run list and want its status and timing.
- A copy job run failed and I need the error code and message.
- I want to know whether a failed copy job run is marked as retriable before trying again.
