---
plane: Fabric
spotultra_id: "32"
operation_id: DeploymentPipelines_DeployStageContent
capability: deployment-lifecycle/deploy-pipeline/deploy-stage-content
method: POST
path: /v1/deploymentPipelines/{deploymentPipelineId}/deploy
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 32 — DeploymentPipelines_DeployStageContent

## 1. Promoting a finished sprint from Development to Test

A team has finished a round of changes to reports, semantic models, and notebooks sitting in the Development stage of their Fabric deployment pipeline. They want that whole body of work moved into the Test stage together, so QA can validate it as one unit. This operation deploys the stage's content forward in a single request.

## 2. Releasing only the approved items to Production

Out of everything sitting in the Test stage, only a subset of items has passed review and is cleared for release. Rather than promoting the entire stage, the caller supplies the specific list of items to deploy into Production, leaving the rest in Test for further work. Because the item list is optional, the same operation handles this selective case.

## 3. Standing up a new target workspace as part of the deployment

A pipeline stage is being deployed into for the first time and has no workspace assigned yet. The caller includes the new workspace configuration — its name and capacity — in the deploy request, so the target workspace is created and populated with the deployed content in the same call.
