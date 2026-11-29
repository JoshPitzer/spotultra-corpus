---
plane: PowerBI
spotultra_id: "257"
operation_id: Pipelines_SelectiveDeploy
capability: deployment-lifecycle/deploy-pipeline/selective-deploy
method: POST
path: /v1.0/myorg/pipelines/{pipelineId}/deploy
host: api.powerbi.com
is_write: true
document: evidence
---

# PowerBI 257 — Pipelines_SelectiveDeploy

## Spec source

`tools/sources/authoring/deployment-lifecycle/actions/deploy-pipeline.json` — the operation located by `"x-spotultra-spotultra-id": "257"` on the PowerBI plane.

## Documentation sources

### `tools/sources/authoring/deployment-lifecycle/actions/deploy-pipeline.json` (spec record)

Deploys the specified items from the source stage of the specified deployment pipeline. (`paths["/v1.0/myorg/pipelines/{pipelineId}/deploy"]["post"].summary`)
Permissions: the user must at least be a contributor on both source and target deployment workspaces. (`paths["/v1.0/myorg/pipelines/{pipelineId}/deploy"]["post"].description`)
Required Scope: Pipeline.Deploy. (`paths["/v1.0/myorg/pipelines/{pipelineId}/deploy"]["post"].description`)
Limitations: Maximum 300 deployed items per request. (`paths["/v1.0/myorg/pipelines/{pipelineId}/deploy"]["post"].description`)

### https://learn.microsoft.com/en-us/rest/api/power-bi/pipelines/selective-deploy

Request body: sourceStageOrder (required integer — Development (0), Test (1), Production (2)); dashboards, dataflows, datamarts, datasets, and reports are each an optional list of items (by sourceId) to deploy; isBackwardDeployment (boolean, default false); newWorkspace (required when the target stage has no assigned workspace); note (string); options (deployment configuration options, settable per entire deployment or per item); updateAppSettings (whether to update the org app in the target workspace).
Responses: 202 Accepted returns a PipelineOperation (id, type, status, lastUpdatedTime, execution timestamps, sourceStageOrder, targetStageOrder).
