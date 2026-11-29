---
plane: PowerBI
spotultra_id: "262"
operation_id: Pipelines_GetPipelineStageArtifacts
capability: deployment-lifecycle/pipeline-stages/list-items
method: GET
path: /v1.0/myorg/pipelines/{pipelineId}/stages/{stageOrder}/artifacts
host: api.powerbi.com
is_write: false
document: evidence
---

# PowerBI 262 — Pipelines_GetPipelineStageArtifacts

## Spec source

`tools/sources/authoring/deployment-lifecycle/actions/pipeline-stages.json` — the operation located by `"x-spotultra-spotultra-id": "262"` on the PowerBI plane.

## Documentation sources

### `tools/sources/authoring/deployment-lifecycle/actions/pipeline-stages.json` (spec record)

"Returns the supported items from the workspace assigned to the specified stage of the specified deployment pipeline." (`paths["/v1.0/myorg/pipelines/{pipelineId}/stages/{stageOrder}/artifacts"]["get"].summary`)
Permissions: "The user must at least be a contributor on the workspace assigned to the specified stage." (`paths["/v1.0/myorg/pipelines/{pipelineId}/stages/{stageOrder}/artifacts"]["get"].description`)
Required Scope: "Pipeline.ReadWrite.All or Pipeline.Read.All" (`paths["/v1.0/myorg/pipelines/{pipelineId}/stages/{stageOrder}/artifacts"]["get"].description`)

### https://learn.microsoft.com/en-us/rest/api/power-bi/pipelines/get-pipeline-stage-artifacts

Interface: `GET https://api.powerbi.com/v1.0/myorg/pipelines/{pipelineId}/stages/{stageOrder}/artifacts`, where `stageOrder` is the deployment pipeline stage order (Development = 0, Test = 1, Production = 2).
Response: a `PipelineStageArtifacts` object with collections for `dashboards`, `dataflows`, `datamarts`, `datasets`, and `reports`, each item carrying `artifactId`, `artifactDisplayName` (or `artifactName` for datasets/reports per the response examples), `sourceArtifactId` (applicable only when the caller has at least contributor access to the source stage workspace), `targetArtifactId` (applicable only when the caller has at least contributor access to the target stage workspace), and `lastDeploymentTime`.
