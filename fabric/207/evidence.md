---
plane: Fabric
spotultra_id: "207"
operation_id: BackgroundJobs_GetExecuteJobInstance
capability: fabric-jobs/background-jobs/get-pipeline-instance
method: GET
path: /v1/workspaces/{workspaceId}/dataPipelines/{dataPipelineId}/jobs/execute/instances/{jobInstanceId}
host: api.fabric.microsoft.com
is_write: false
document: evidence
---

# Fabric 207 — BackgroundJobs_GetExecuteJobInstance

## Spec source

`tools/sources/authoring/fabric-jobs/actions/background-jobs.json` — the operation located by `"x-spotultra-spotultra-id": "207"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/fabric-jobs/actions/background-jobs.json` (spec record)

"Returns the specified execute job instance for a data pipeline." (`paths["/v1/workspaces/{workspaceId}/dataPipelines/{dataPipelineId}/jobs/execute/instances/{jobInstanceId}"]["get"].summary`)
Required Delegated Scopes: DataPipeline.Read.All or DataPipeline.ReadWrite.All or Item.Read.All or Item.ReadWrite.All. (`paths["/v1/workspaces/{workspaceId}/dataPipelines/{dataPipelineId}/jobs/execute/instances/{jobInstanceId}"]["get"].description`)
200 OK returns a `DataPipelineExecuteJobInstance` object and a `Retry-After` header — "The number of seconds to wait before checking the status of the job instance." (`paths["/v1/workspaces/{workspaceId}/dataPipelines/{dataPipelineId}/jobs/execute/instances/{jobInstanceId}"]["get"].responses["200"].description`)
429 Too Many Requests: "The service rate limit was exceeded. The server returns a `Retry-After` header indicating, in seconds, how long the client must wait before sending additional requests." (`paths["/v1/workspaces/{workspaceId}/dataPipelines/{dataPipelineId}/jobs/execute/instances/{jobInstanceId}"]["get"].responses["429"].description`)
Other status codes (`ErrorResponse`), common error codes: `InsufficientPrivileges` — "The caller does not have sufficient permissions to access the item." (`paths["/v1/workspaces/{workspaceId}/dataPipelines/{dataPipelineId}/jobs/execute/instances/{jobInstanceId}"]["get"].responses.default.description`); `ItemNotFound` — "Requested item id not found." (`paths["/v1/workspaces/{workspaceId}/dataPipelines/{dataPipelineId}/jobs/execute/instances/{jobInstanceId}"]["get"].responses.default.description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/datapipeline/background-jobs/get-execute-job-instance

Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `GET https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/dataPipelines/{dataPipelineId}/jobs/execute/instances/{jobInstanceId}`.
URI parameters: `dataPipelineId` (path, required, uuid) — the data pipeline ID; `jobInstanceId` (path, required, uuid) — the job instance ID; `workspaceId` (path, required, uuid) — the workspace ID.
`DataPipelineExecuteJobInstance` fields: `id` (uuid, Job instance Id), `itemId` (uuid, Item Id), `jobType` (string, Job type), `invokeType` (InvokeType enum: `Scheduled` for a job run by its schedule, `Manual` for a job started by hand), `status` (ItemJobStatus enum: NotStarted, InProgress, Completed, Failed, Cancelled, Deduped — the last meaning this instance was skipped because another instance of the same job type was already running), `rootActivityId` (uuid, an ID for tracing requests across services), `startTimeUtc` (string, Job start time in UTC), `endTimeUtc` (string, Job end time in UTC), `failureReason` (ErrorResponse, the error returned when the job fails).
The documented `200` response is a single `DataPipelineExecuteJobInstance` object with string members `id`, `itemId`, `jobType`, `invokeType`, `status`, `rootActivityId`, `startTimeUtc` and `endTimeUtc` and an optional `failureReason` error object, none of them always present.

## Upstream change

The spec copy was brought to `dataPipeline/swagger.json` paths["/workspaces/{workspaceId}/dataPipelines/{dataPipelineId}/jobs/execute/instances/{jobInstanceId}"].get in https://github.com/microsoft/fabric-rest-api-specs.git at commit `3f8600f9cbe3105b91015db31a6cd96915eeebd4`, committed 2026-11-10 by tools/update-operations.

Contract members and keys that changed (+ added, - removed):

- `response.variants[200].members[failureReason.moreDetails].items.members[+parameters]`
- `response.variants[200].members[+failureReason.parameters]`

## Operation note

The facts of the note are recorded in the evidence card of Fabric 928.
