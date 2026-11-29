---
plane: Fabric
spotultra_id: "762"
operation_id: BackgroundJobs_GetExecuteJobInstance
capability: data-factory/copy-job/get-execute-instance
method: GET
path: /v1/workspaces/{workspaceId}/copyJobs/{copyJobId}/jobs/execute/instances/{jobInstanceId}
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 762 — BackgroundJobs_GetExecuteJobInstance

## 1. Following an on-demand run

A script starts a copy job run with fabric/815, takes the job instance URL from the `Location` header, and calls fabric/762 after each `Retry-After` interval until the status is `Completed` or `Failed`.

## 2. Diagnosing a failure

An engineer finds a failed run in the list from fabric/761 and reads it with fabric/762; the `failureReason.errorCode` and `message` point to the cause, and `isRetriable` tells them whether a rerun with fabric/815 makes sense.

## 3. Measuring run duration

For a run listed by fabric/761, an analyst reads `startTimeUtc` and `endTimeUtc` from fabric/762 to record how long the copy took.
