---
plane: Fabric
spotultra_id: "206"
operation_id: BackgroundJobs_RunOnDemandExecute
capability: fabric-jobs/background-jobs/run-pipeline-execute
method: POST
path: /v1/workspaces/{workspaceId}/dataPipelines/{dataPipelineId}/jobs/execute/instances
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 206 — BackgroundJobs_RunOnDemandExecute

## Spec source

`tools/sources/authoring/fabric-jobs/actions/background-jobs.json` — the operation located by `"x-spotultra-spotultra-id": "206"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/fabric-jobs/actions/background-jobs.json` (spec record)

"Runs an on-demand execute job instance." (`paths["/v1/workspaces/{workspaceId}/dataPipelines/{dataPipelineId}/jobs/execute/instances"]["post"].summary`)

Required Delegated Scopes: "Specific scope: DataPipeline.Execute.All or Item.Execute.All." (`paths["/v1/workspaces/{workspaceId}/dataPipelines/{dataPipelineId}/jobs/execute/instances"]["post"].description`)

URI parameters: `dataPipelineId` (path, required, uuid) — "The data pipeline ID." (`paths["/v1/workspaces/{workspaceId}/dataPipelines/{dataPipelineId}/jobs/execute/instances"]["post"].parameters[1].description`); `workspaceId` (path, required, uuid) — "The workspace ID." (`paths["/v1/workspaces/{workspaceId}/dataPipelines/{dataPipelineId}/jobs/execute/instances"]["post"].parameters[0].description`) No request body.

Responses: `202 Accepted` — "Request accepted, job execution is in progress," (`paths["/v1/workspaces/{workspaceId}/dataPipelines/{dataPipelineId}/jobs/execute/instances"]["post"].responses["202"].description`) with a `Location` header ("The URL to the job instance resource" (`paths["/v1/workspaces/{workspaceId}/dataPipelines/{dataPipelineId}/jobs/execute/instances"]["post"].responses["202"].description`)) and a `Retry-After` header ("The number of seconds the client should wait before polling the job status for the first time. Clients must use this value to determine when to check the job status and should wait at least this many seconds before the first status poll." (`paths["/v1/workspaces/{workspaceId}/dataPipelines/{dataPipelineId}/jobs/execute/instances"]["post"].responses["202"].description`)); `429 Too Many Requests` — "The service rate limit was exceeded. The server returns a `Retry-After` header indicating, in seconds, how long the client must wait before sending additional requests." (`paths["/v1/workspaces/{workspaceId}/dataPipelines/{dataPipelineId}/jobs/execute/instances"]["post"].responses["429"].description`); other status codes carry common error codes InsufficientPrivileges, InvalidJobType, TooManyRequestsForJobs, ItemNotFound.

### https://learn.microsoft.com/en-us/rest/api/fabric/datapipeline/background-jobs/run-on-demand-execute

This page's URI is an exact match to id 206's path and is published under the `DataPipeline` service.

Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.

`POST /v1/workspaces/{workspaceId}/dataPipelines/{dataPipelineId}/jobs/execute/instances` takes no request body and answers `202` with a `Location` header pointing to the job instance (`/v1/workspaces/{workspaceId}/items/{itemId}/jobs/instances/{jobInstanceId}`) and a `Retry-After` header giving the polling delay.

Note: the corpus's spec entry for this operation previously carried a different item type's content verbatim (summary, permissions, `Dataflow.Execute.All` scope, "No" service-principal/managed-identity support, an optional request body, and a `dataflowId` path parameter absent from this operation's own URL) — copied from the Dataflow-service form of the same generically-named `BackgroundJobs_RunOnDemandExecute` operation. That defect has been corrected in the spec; this file is grounded on the DataPipeline-specific documentation above, which has always been this operation's true interface.

## Operation note

The facts of the note are recorded in the evidence cards of Fabric 370, how a run takes its parameters, and Fabric 928, the activities of a run.
