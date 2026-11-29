---
plane: PowerBI
spotultra_id: "261"
operation_id: Pipelines_GetPipelineStages
capability: deployment-lifecycle/pipeline-stages/list
method: GET
path: /v1.0/myorg/pipelines/{pipelineId}/stages
host: api.powerbi.com
is_write: false
document: evidence
---

# PowerBI 261 — Pipelines_GetPipelineStages

## Spec source

`tools/sources/authoring/deployment-lifecycle/actions/pipeline-stages.json` — the operation located by `"x-spotultra-spotultra-id": "261"` on the PowerBI plane.

## Documentation sources

### `tools/sources/authoring/deployment-lifecycle/actions/pipeline-stages.json` (spec record)

"Returns the stages of the specified deployment pipeline." (`paths["/v1.0/myorg/pipelines/{pipelineId}/stages"]["get"].summary`)
Required Scope: "Pipeline.ReadWrite.All or Pipeline.Read.All" (`paths["/v1.0/myorg/pipelines/{pipelineId}/stages"]["get"].description`)

### https://learn.microsoft.com/en-us/rest/api/power-bi/pipelines/get-pipeline-stages

Interface: `GET https://api.powerbi.com/v1.0/myorg/pipelines/{pipelineId}/stages`.
Response: a `PipelineStages` OData response wrapper with a `value` array of `PipelineStage` items, each carrying `order`, and — only applicable when there's an assigned workspace — `workspaceId` and `workspaceName` (the latter only when the caller has access to the workspace).
