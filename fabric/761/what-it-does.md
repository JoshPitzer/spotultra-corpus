---
plane: Fabric
spotultra_id: "761"
operation_id: BackgroundJobs_ListExecuteJobInstances
capability: data-factory/copy-job/list-execute-instances
method: GET
path: /v1/workspaces/{workspaceId}/copyJobs/{copyJobId}/jobs/execute/instances
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 761 — BackgroundJobs_ListExecuteJobInstances

## Operation

GET `/v1/workspaces/{workspaceId}/copyJobs/{copyJobId}/jobs/execute/instances` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

Lists the execute job instances of one copy job, that is, its past and current runs, whether started on demand or by a schedule. It only reports runs; it does not start anything.

## What it returns or changes

A completed run can return null for `failureReason`.

Returns 200 with a `value` array of job instances for the copy job. Each instance carries the same fields fabric/762 returns for one run, such as `id`, `jobType`, `invokeType`, `status`, `startTimeUtc`, `endTimeUtc` and, for failed runs, `failureReason`. The list is paginated: when more results exist the response includes `continuationToken` and `continuationUri`, and the token is passed back as the `continuationToken` query parameter to get the next page.

## Who can call it and at what scope

The read is scoped to one copy job in one workspace. The caller must have a viewer workspace role. Required delegated scopes: CopyJob.Read.All, CopyJob.ReadWrite.All, Item.Read.All or Item.ReadWrite.All. Both user identities and service principals or managed identities are supported.

## Limitations

The service enforces a rate limit and returns 429 with a `Retry-After` header, in seconds, when it is exceeded. Results are paginated.
