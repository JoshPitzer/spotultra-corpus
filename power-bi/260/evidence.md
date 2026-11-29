---
plane: PowerBI
spotultra_id: "260"
operation_id: Pipelines_GetPipelineOperation
capability: deployment-lifecycle/pipeline-operations/get
method: GET
path: /v1.0/myorg/pipelines/{pipelineId}/operations/{operationId}
host: api.powerbi.com
is_write: false
document: evidence
---

# PowerBI 260 — Pipelines_GetPipelineOperation

## Spec source

`tools/sources/authoring/deployment-lifecycle/actions/pipeline-operations.json` — the operation located by `"x-spotultra-spotultra-id": "260"` on the PowerBI plane.

## Documentation sources

### `tools/sources/authoring/deployment-lifecycle/actions/pipeline-operations.json` (spec record)

Required Scope: Pipeline.ReadWrite.All or Pipeline.Read.All. (`paths["/v1.0/myorg/pipelines/{pipelineId}/operations/{operationId}"]["get"].description`)

### https://learn.microsoft.com/en-us/rest/api/power-bi/pipelines/get-pipeline-operation

Returns the details of the specified deploy operation performed on the specified deployment pipeline, including the deployment execution plan. Use to track the status of a deploy operation.
Interface: `GET https://api.powerbi.com/v1.0/myorg/pipelines/{pipelineId}/operations/{operationId}`.
URI parameters: `pipelineId` (path, required, string uuid) — the deployment pipeline ID; `operationId` (path, required, string uuid) — the operation ID.
Response type on 200 OK is `PipelineOperation`, carrying id, type (`Deploy`), status (NotStarted, Executing, Succeeded, Failed), lastUpdatedTime, executionStartTime, executionEndTime, sourceStageOrder and targetStageOrder, performedBy, note, preDeploymentDiffInformation, and an executionPlan.
The executionPlan contains an array of steps, each with an index, type (DatasetDeployment, ReportDeployment, DashboardDeployment, DataflowDeployment, DatamartDeployment), status, preDeploymentDiffState (New, Different, NoDifference), sourceAndTarget item identifiers/display names, and an error object if the step failed.
