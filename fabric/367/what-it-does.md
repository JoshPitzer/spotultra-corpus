---
plane: Fabric
spotultra_id: "367"
operation_id: JobScheduler_ListItemJobInstances
capability: fabric-jobs/item-jobs/list-instances
method: GET
path: /v1/workspaces/{workspaceId}/items/{itemId}/jobs/instances
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
note: Pipeline: runs that another pipeline started with `ExecutePipeline` are not listed. Read the other pipeline's run with fabric/928: `output.pipelineRunId` is the ID of the run it started. Why a Spark run failed is in its driver log: fabric/929 for a notebook, 930 for a Spark job definition. For table maintenance it may be in that of fabric/931.
---

# Fabric 367 — JobScheduler_ListItemJobInstances

## Operation

GET `/v1/workspaces/{workspaceId}/items/{itemId}/jobs/instances` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation returns a list of job run instances for a specific item in a workspace, identified by the workspace ID and the item ID. A job instance is a single run of a job on that item — whether it was triggered on a schedule or invoked manually — and this call returns the history of those runs. Runs of a pipeline that another pipeline starts with `ExecutePipeline` are not listed.

Results support pagination through a `continuationToken` query parameter for retrieving further pages when more instances exist than fit in one response. An optional `jobType` query parameter narrows the list to one job type; Microsoft's published `JobScheduler_RunOnDemandItemJob` examples return this route with `?jobType={jobType}` as the tracking URL, which establishes that the route accepts the member, while Microsoft's published parameter table for this operation omits it.

## What it returns or changes

The response is an `ItemJobInstances` object containing a `value` array of `ItemJobInstance` entries. Each entry includes the job instance's `id`, the `itemId` it ran against, its `jobType`, its `invokeType` (`Scheduled` or `Manual`), its `status` (`NotStarted`, `InProgress`, `Completed`, `Failed`, `Cancelled`, or `Deduped`), a `rootActivityId` for tracing, `startTimeUtc`, `endTimeUtc`, and a `failureReason` when the run failed. A `continuationToken` and `continuationUri` are included when more results remain.

## Who can call it and at what scope

Results are scoped to the specific item the caller has access to, not tenant-wide: the caller needs the appropriate delegated Item scope for that item. Required delegated scopes are Item.ReadWrite.All or Item.Read.All (generic), or the item-type-specific equivalents such as Notebook.ReadWrite.All or Notebook.Read.All. Supported identities are user, service principal, and managed identity.

## Limitations

Most items have a limit of 100 recently completed entities returned; there is no limit stated for active entities. The service enforces a rate limit; a 429 response includes a `Retry-After` header indicating how long to wait before retrying. Common errors: `InsufficientPrivileges` — the caller lacks sufficient permissions to access the item; `ItemNotFound` — the requested item ID was not found.
