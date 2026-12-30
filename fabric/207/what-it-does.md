---
plane: Fabric
spotultra_id: "207"
operation_id: BackgroundJobs_GetExecuteJobInstance
capability: fabric-jobs/background-jobs/get-pipeline-instance
method: GET
path: /v1/workspaces/{workspaceId}/dataPipelines/{dataPipelineId}/jobs/execute/instances/{jobInstanceId}
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
note: For the activities of this run and the error of each, use fabric/928 with the same job instance ID. For a failed run, an empty list means that Fabric refused it before its first activity.
---

# Fabric 207 — BackgroundJobs_GetExecuteJobInstance

## Operation

GET `/v1/workspaces/{workspaceId}/dataPipelines/{dataPipelineId}/jobs/execute/instances/{jobInstanceId}` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation retrieves a single execute job instance for a specific data pipeline in a Fabric workspace, identified by the workspace ID, the data pipeline's item ID, and the job instance ID. It is a point lookup: given the identifiers of one already-triggered pipeline run, it returns that run's current record.

It does not start a run and does not change any run's state — it reads back what a data pipeline execute job instance looked like at the moment of the call, which is what makes it the right operation for checking on a run that was already kicked off elsewhere.

## What it returns or changes

The response body is a `DataPipelineExecuteJobInstance` object containing: `id` (the job instance's own ID), `itemId` (the data pipeline's item ID), `jobType`, `invokeType` (`Scheduled` or `Manual`), `status` (`NotStarted`, `InProgress`, `Completed`, `Failed`, `Cancelled`, or `Deduped`), `rootActivityId` (for tracing the request across services), `startTimeUtc`, `endTimeUtc`, and `failureReason` (populated with error details when the job failed). A successful response also carries a `Retry-After` header telling the caller how many seconds to wait before checking the status again.

## Who can call it and at what scope

Results are scoped to the caller: the response reflects only the single data pipeline job instance identified by the path parameters, within the workspace the caller specifies. The caller needs the delegated scope `DataPipeline.Read.All`, `DataPipeline.ReadWrite.All`, `Item.Read.All`, or `Item.ReadWrite.All`. Both user identities and service principal / managed identities are supported.

## Limitations

The service enforces a rate limit; when exceeded it returns a `429 Too Many Requests` response with a `Retry-After` header indicating how long to wait before retrying. This is a single-item lookup, so no pagination applies. No preview/beta flags or plan restrictions are stated for this operation.
