---
plane: PowerBI
spotultra_id: "259"
operation_id: Pipelines_GetPipelineOperations
capability: deployment-lifecycle/pipeline-operations/list
method: GET
path: /v1.0/myorg/pipelines/{pipelineId}/operations
host: api.powerbi.com
is_write: false
document: evidence
---

# PowerBI 259 — Pipelines_GetPipelineOperations

## Spec source

`tools/sources/authoring/deployment-lifecycle/actions/pipeline-operations.json` — the operation located by `"x-spotultra-spotultra-id": "259"` on the PowerBI plane.

## Documentation sources

### `tools/sources/authoring/deployment-lifecycle/actions/pipeline-operations.json` (spec record)

Returns a list of the up-to-20 most recent deploy operations performed on the specified deployment pipeline. (`paths["/v1.0/myorg/pipelines/{pipelineId}/operations"]["get"].summary`)
Required Scope: Pipeline.ReadWrite.All or Pipeline.Read.All. (`paths["/v1.0/myorg/pipelines/{pipelineId}/operations"]["get"].description`)

### https://learn.microsoft.com/en-us/rest/api/power-bi/pipelines/get-pipeline-operations

Interface: `GET https://api.powerbi.com/v1.0/myorg/pipelines/{pipelineId}/operations`.
URI parameter: `pipelineId` (path, required, string uuid) — the deployment pipeline ID.
Response type on 200 OK is `PipelineOperations`, an OData response wrapper with a `value` array of `PipelineOperation` items.
Each `PipelineOperation` carries id, type (`Deploy`), status (`NotStarted`, `Executing`, `Succeeded`, `Failed`), lastUpdatedTime, executionStartTime, executionEndTime, sourceStageOrder and targetStageOrder (numeric stage identifiers: Development (0), Test (1), Production (2)), performedBy (a `PipelineOperationUser` with userPrincipalName or principalObjectID and a principalType of None, User, Group, or App), a note, and preDeploymentDiffInformation (newArtifactsCount, differentArtifactsCount, noDifferenceArtifactsCount).
The sample request/response does not show a `continuationToken`/paging mechanism on this Power BI endpoint, unlike the equivalent Fabric endpoint.
