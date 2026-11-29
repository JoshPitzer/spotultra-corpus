---
plane: Fabric
spotultra_id: "207"
operation_id: BackgroundJobs_GetExecuteJobInstance
capability: fabric-jobs/background-jobs/get-pipeline-instance
method: GET
path: /v1/workspaces/{workspaceId}/dataPipelines/{dataPipelineId}/jobs/execute/instances/{jobInstanceId}
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 207 — BackgroundJobs_GetExecuteJobInstance

## 1. Checking whether an overnight pipeline run finished

A data engineer scheduled a data pipeline to run overnight and comes in the next morning wanting to know whether it succeeded before the downstream reports refresh. They already have the job instance ID from the trigger response, so they call this operation to see the current status and, if it finished, the end time.

## 2. Diagnosing why a pipeline run failed

A pipeline that normally succeeds reports a failure to the team monitoring it. Someone pulls up the specific job instance by ID to read the `failureReason` details and the timestamps, so they can understand what went wrong and when.

## 3. Polling a just-triggered pipeline run to completion

An automation script just triggered a data pipeline run and received a job instance ID back. It calls this operation repeatedly, respecting the `Retry-After` header each time, until the status moves from `InProgress` to a finished state like `Completed` or `Failed`.
