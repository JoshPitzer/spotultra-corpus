---
plane: PowerBI
spotultra_id: "258"
operation_id: Pipelines_DeployAll
capability: deployment-lifecycle/deploy-pipeline/deploy-all
method: POST
path: /v1.0/myorg/pipelines/{pipelineId}/deployAll
host: api.powerbi.com
is_write: true
document: evidence
---

# PowerBI 258 — Pipelines_DeployAll

## Spec source

`tools/sources/authoring/deployment-lifecycle/actions/deploy-pipeline.json` — the operation located by `"x-spotultra-spotultra-id": "258"` on the PowerBI plane.

## Documentation sources

### `tools/sources/authoring/deployment-lifecycle/actions/deploy-pipeline.json` (spec record)

Deploys all supported items from the source stage of the specified deployment pipeline. (`paths["/v1.0/myorg/pipelines/{pipelineId}/deployAll"]["post"].summary`)
Permissions: the user must at least be a contributor on both source and target deployment workspaces. (`paths["/v1.0/myorg/pipelines/{pipelineId}/deployAll"]["post"].description`)
Required Scope: Pipeline.Deploy. (`paths["/v1.0/myorg/pipelines/{pipelineId}/deployAll"]["post"].description`)
Limitations: Maximum 300 deployed items per request. (`paths["/v1.0/myorg/pipelines/{pipelineId}/deployAll"]["post"].description`)

### https://learn.microsoft.com/en-us/rest/api/power-bi/pipelines/deploy-all

Request body: `sourceStageOrder` (required integer; 0 = Development, 1 = Test, 2 = Production); `isBackwardDeployment` (boolean, false unless set); `newWorkspace`, which must be given if no workspace is assigned to the target stage; `note` (string); `options`, which configure the deployment as a whole; and `updateAppSettings`, which controls whether the org app in the target workspace is updated. The body takes no list of items: it has no dashboards, reports, datasets, dataflows or datamarts fields.
Responses: 202 Accepted returns a PipelineOperation (id, type, status, lastUpdatedTime, execution timestamps, sourceStageOrder, targetStageOrder).
