---
plane: Fabric
spotultra_id: "32"
operation_id: DeploymentPipelines_DeployStageContent
capability: deployment-lifecycle/deploy-pipeline/deploy-stage-content
method: POST
path: /v1/deploymentPipelines/{deploymentPipelineId}/deploy
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 32 — DeploymentPipelines_DeployStageContent

## Operation

POST `/v1/deploymentPipelines/{deploymentPipelineId}/deploy` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation deploys the content of one stage of a Fabric deployment pipeline forward into the next consecutive stage. The caller identifies the deployment pipeline, then names a source stage and a target stage; deploying to a previous (earlier) stage is only possible when that target stage is empty.

By default, every supported item in the source stage is deployed. If the caller supplies an explicit list of items, only those items are deployed instead — the operation covers both the "deploy everything in this stage" case and the "deploy a chosen subset" case for the Fabric plane, driven entirely by whether an items list is included in the request.

The operation runs as a long-running operation: Fabric accepts the request and carries out the deployment asynchronously, so the caller polls the returned operation status rather than waiting on the initial response.

## What it returns or changes

A successful synchronous completion (200) returns a DeploymentPipelineOperationExtendedInfo object describing the operation: its id, status, execution plan (the list of deployment steps), and pre-deployment diff information — counts of items that are new, different, or identical between source and target stage before the deployment ran. An in-progress deployment (202) instead returns a Location header, an x-ms-operation-id, a deployment-id, and a Retry-After value, all used to track the deployment through completion.

In terms of tenant state, this operation writes to the target stage's workspace: it creates, overwrites, or otherwise updates the Fabric items in that workspace to match the source stage. Notable optional parameters: `items` narrows the deployment to a specific list rather than the full stage; `note` (up to 1024 characters) attaches a description to the deployment; `createdWorkspaceDetails` supplies the capacity and name needed when the target stage has no workspace assigned yet; and `options.allowCrossRegionDeployment` (default `false`) permits the deployment to cross Azure regions. An optional `beta` query parameter turns on Beta features when set to `true`, among them deployment plans supplied through `options.deploymentPlan`; if it is omitted or `false`, only generally available behavior applies and a deployment plan in the body is rejected.

## Who can call it and at what scope

This operation is scoped to the specific deployment pipeline and its two workspaces, not tenant-wide. The caller must hold the admin deployment pipelines role on the pipeline, and must also be at least a contributor on both the source and target deployment workspaces. The required delegated scope is Pipeline.Deploy.

Supported Microsoft Entra identities: a user identity is fully supported. A service principal or managed identity is supported only when every item involved in the deployment itself supports service principals.

## Limitations

Maximum 300 deployed items per request. A step that runs a job of a deployment plan has no source item ID.
