---
plane: Fabric
spotultra_id: "32"
operation_id: DeploymentPipelines_DeployStageContent
capability: deployment-lifecycle/deploy-pipeline/deploy-stage-content
method: POST
path: /v1/deploymentPipelines/{deploymentPipelineId}/deploy
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 32 — DeploymentPipelines_DeployStageContent

## Spec source

`tools/sources/authoring/deployment-lifecycle/actions/deploy-pipeline.json` — the operation located by `"x-spotultra-spotultra-id": "32"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/deployment-lifecycle/actions/deploy-pipeline.json` (spec record)

Deploys items from the specified stage of the specified deployment pipeline. (`paths["/v1/deploymentPipelines/{deploymentPipelineId}/deploy"]["post"].summary`)
This API supports long running operations (LRO). (`paths["/v1/deploymentPipelines/{deploymentPipelineId}/deploy"]["post"].description`)
Permissions: the caller must have an admin deployment pipelines role. The user must be at least a contributor on both source and target deployment workspaces. (`paths["/v1/deploymentPipelines/{deploymentPipelineId}/deploy"]["post"].description`)
Required Delegated Scopes: Pipeline.Deploy. (`paths["/v1/deploymentPipelines/{deploymentPipelineId}/deploy"]["post"].description`)
Limitations: Maximum 300 deployed items per request. (`paths["/v1/deploymentPipelines/{deploymentPipelineId}/deploy"]["post"].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/core/deployment-pipelines/deploy-stage-content

Microsoft Entra supported identities: User — Yes. Service principal and Managed identities — only supported when all the items involved in the operation support service principals.
Request body: `sourceStageId` (required), `targetStageId` (required), `createdWorkspaceDetails` (required when the stage being deployed to has no workspace assigned), `items` (the items to deploy; when it is omitted, every supported item in the stage is deployed), `note` (string, at most 1024 characters long), `options.allowCrossRegionDeployment` (boolean, defaults to `false`).
Responses: 200 OK returns a DeploymentPipelineOperationExtendedInfo (id, status, execution plan, pre-deployment diff information of new/different/identical item counts). 202 Accepted returns Location, x-ms-operation-id, deployment-id, and Retry-After headers while the deployment is in progress. 429 indicates the service rate limit was exceeded, with a Retry-After header.

## Upstream change

The spec copy was brought to `platform/swagger.json` paths["/deploymentPipelines/{deploymentPipelineId}/deploy"].post in https://github.com/microsoft/fabric-rest-api-specs.git at commit `3f8600f9cbe3105b91015db31a6cd96915eeebd4`, committed 2026-11-10 by tools/update-operations.

Contract members and keys that changed (+ added, - removed):

- `body.members[+options.itemOptionsBySourceItemId]`
- `body.members[+options.deploymentPlan.referenceType]`
- `body.members[+options.deploymentPlan.itemId]`
- `body.members[+options.deploymentPlan.logicalId]`
- `body.discriminators`
- `response.variants[200].members[executionPlan.steps].items.members[error.moreDetails].items.members[+parameters]`
- `response.variants[200].members[executionPlan.steps].items.members[+error.parameters]`
- `query_parameters`

## Service behaviour

On 2026-12-25 (UTC), in a development tenant, a deployment with a deployment plan succeeded, and the step that ran a job (`FabricJob`) had no `sourceAndTarget.sourceItemId`. The spec copy required the member; it no longer does, and the contract does not promise it.
