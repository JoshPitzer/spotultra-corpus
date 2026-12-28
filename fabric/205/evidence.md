---
plane: Fabric
spotultra_id: "205"
operation_id: BackgroundJobs_ListExecuteJobInstances
capability: fabric-jobs/background-jobs/list-pipeline-instances
method: GET
path: /v1/workspaces/{workspaceId}/dataPipelines/{dataPipelineId}/jobs/execute/instances
host: api.fabric.microsoft.com
is_write: false
document: evidence
---

# Fabric 205 — BackgroundJobs_ListExecuteJobInstances

## Spec source

`tools/sources/authoring/fabric-jobs/actions/background-jobs.json` — the operation located by `"x-spotultra-spotultra-id": "205"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/fabric-jobs/actions/background-jobs.json` (spec record)

"Returns a list of execute job instances for the specified data pipeline. This API supports pagination." (`paths["/v1/workspaces/{workspaceId}/dataPipelines/{dataPipelineId}/jobs/execute/instances"]["get"].summary`, `paths["/v1/workspaces/{workspaceId}/dataPipelines/{dataPipelineId}/jobs/execute/instances"]["get"].description`)
Required Delegated Scopes: DataPipeline.Read.All or DataPipeline.ReadWrite.All or Item.Read.All or Item.ReadWrite.All. (`paths["/v1/workspaces/{workspaceId}/dataPipelines/{dataPipelineId}/jobs/execute/instances"]["get"].description`)
Responses: `200 OK` returns a `DataPipelineExecuteJobInstances` object; `429 Too Many Requests` returns an `ErrorResponse` with a `Retry-After` header; other status codes return `ErrorResponse` with common error codes InsufficientPrivileges ("The caller does not have sufficient permissions to access the item." (`paths["/v1/workspaces/{workspaceId}/dataPipelines/{dataPipelineId}/jobs/execute/instances"]["get"].responses.default.description`)) and ItemNotFound ("Requested item id not found." (`paths["/v1/workspaces/{workspaceId}/dataPipelines/{dataPipelineId}/jobs/execute/instances"]["get"].responses.default.description`)).

### https://learn.microsoft.com/en-us/rest/api/fabric/datapipeline/background-jobs/list-execute-job-instances

Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `GET https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/dataPipelines/{dataPipelineId}/jobs/execute/instances`, with an optional `continuationToken` query parameter for paging.
`DataPipelineExecuteJobInstances` fields: `continuationToken`, `continuationUri`, and `value` (array of `DataPipelineExecuteJobInstance`).
`DataPipelineExecuteJobInstance` fields: `id`, `itemId`, `jobType`, `invokeType` (Scheduled or Manual), `status` (NotStarted, InProgress, Completed, Failed, Cancelled, Deduped), `rootActivityId`, `startTimeUtc`, `endTimeUtc`, `failureReason`.
The documented `200` response is an object whose always-present `value` array holds job instance objects with string members `id`, `itemId`, `jobType`, `invokeType`, `status`, `rootActivityId`, `startTimeUtc` and `endTimeUtc` and an optional `failureReason` error object, none of them always present, alongside optional `continuationToken` and `continuationUri`; since `invokeType` can hold `Manual` or `Scheduled`, the list covers both hand-started and scheduled runs of the pipeline.

## Upstream change

The spec copy was brought to `dataPipeline/swagger.json` paths["/workspaces/{workspaceId}/dataPipelines/{dataPipelineId}/jobs/execute/instances"].get in https://github.com/microsoft/fabric-rest-api-specs.git at commit `3f8600f9cbe3105b91015db31a6cd96915eeebd4`, committed 2026-11-10 by tools/update-operations.

Contract members and keys that changed (+ added, - removed):

- `response.variants[200].members[value].items.members[failureReason.moreDetails].items.members[+parameters]`
- `response.variants[200].members[value].items.members[+failureReason.parameters]`

## Service behaviour

On 2026-12-28 (UTC), in a development tenant, this list answered 404 `NotFound` twice for one pipeline that exists, while fabric/367 listed its runs. It answered the same for a second pipeline, whose runs had all been refused at their start. A pipeline that was run once directly and twice by another one with `ExecutePipeline` had only the direct run in the list.
