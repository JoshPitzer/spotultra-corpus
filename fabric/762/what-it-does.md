---
plane: Fabric
spotultra_id: "762"
operation_id: BackgroundJobs_GetExecuteJobInstance
capability: data-factory/copy-job/get-execute-instance
method: GET
path: /v1/workspaces/{workspaceId}/copyJobs/{copyJobId}/jobs/execute/instances/{jobInstanceId}
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
note: The reply has no row counts: count the rows at the destination. For some failures it says only that an inner activity failed; fabric/928 does not give that activity's error either.
---

# Fabric 762 — BackgroundJobs_GetExecuteJobInstance

## Operation

GET `/v1/workspaces/{workspaceId}/copyJobs/{copyJobId}/jobs/execute/instances/{jobInstanceId}` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

Gets one execute job instance of a copy job, meaning the current state and details of a single run, identified by workspace, copy job and job instance ID. It is the read used to follow a run started with fabric/815 until it finishes.

## What it returns or changes

A completed run can return null for `failureReason`.

Returns 200 with the job instance: `id`, `itemId`, `jobType`, `invokeType`, `status`, `rootActivityId`, `startTimeUtc`, `endTimeUtc`, and a `failureReason` object (`errorCode`, `message`, `requestId`, `isRetriable`, related resource and more details) when the run failed. A `Retry-After` header gives the number of seconds to wait before checking the status again.

When polling a run, `NotStarted` and `InProgress` mean it is still pending, `Completed` and `Deduped` mean it succeeded, and `Failed` and `Cancelled` mean it did not.

## Who can call it and at what scope

The read is scoped to one copy job in one workspace. The caller must have read permission on the copy job item. Required delegated scopes: CopyJob.Read.All, CopyJob.ReadWrite.All, Item.Read.All or Item.ReadWrite.All. Both user identities and service principals or managed identities are supported.

## Limitations

The service enforces a rate limit and returns 429 with a `Retry-After` header, in seconds, when it is exceeded.
