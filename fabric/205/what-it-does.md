---
plane: Fabric
spotultra_id: "205"
operation_id: BackgroundJobs_ListExecuteJobInstances
capability: fabric-jobs/background-jobs/list-pipeline-instances
method: GET
path: /v1/workspaces/{workspaceId}/dataPipelines/{dataPipelineId}/jobs/execute/instances
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
note: Runs that another pipeline started with `ExecutePipeline` are not listed. If this answers 404 for a pipeline that exists, fabric/367 lists its runs.
---

# Fabric 205 — BackgroundJobs_ListExecuteJobInstances

## Operation

GET `/v1/workspaces/{workspaceId}/dataPipelines/{dataPipelineId}/jobs/execute/instances` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation returns the list of execute job instances that have been run for one specific data pipeline in a Fabric workspace. Each entry in the list is one run of that pipeline, whether it was triggered manually or by a schedule — it does not run or trigger anything itself, it only reports on runs that already happened or are happening. Runs that another pipeline starts with `ExecutePipeline` are not listed.

The list covers both in-flight and completed runs: each returned job instance carries a status such as NotStarted, InProgress, Completed, Failed, Cancelled, or Deduped, along with start and end timestamps and, when a run failed, the failure reason. This makes the operation the way to check the run history and current run state of a data pipeline's execute jobs.

Because a pipeline can accumulate many job instances over time, the response is paginated: a caller pages through results using a continuation token until no more remain.

## What it returns or changes

The response is a list of data pipeline execute job instances. Each instance includes the job instance ID, the pipeline's item ID, the job type, the invoke type (Scheduled or Manual — how the run was started), the status, a root activity ID for cross-service tracing, start and end times in UTC, and the failure reason if the job failed. When more results are available, the response also includes a continuation token and continuation URI for fetching the next page; the optional `continuationToken` query parameter is used to request that next page.

## Who can call it and at what scope

Results are scoped to the single data pipeline identified by `dataPipelineId` within the given `workspaceId` — not tenant-wide. The caller needs one of the delegated scopes DataPipeline.Read.All, DataPipeline.ReadWrite.All, Item.Read.All, or Item.ReadWrite.All. Both user identities and service principal or managed identities are supported.

## Limitations

The service enforces a rate limit; when exceeded it returns a 429 response with a `Retry-After` header indicating how long to wait. Results are paginated rather than returned all at once. No plan restrictions or preview/beta flags are stated for this operation. It can answer `404` for a pipeline that exists; fabric/367 then lists the runs.
