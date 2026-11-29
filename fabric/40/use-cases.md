---
plane: Fabric
spotultra_id: "40"
operation_id: DeploymentPipelines_UpdateDeploymentPipelineStage
capability: deployment-lifecycle/pipeline-stages/update
method: PATCH
path: /v1/deploymentPipelines/{deploymentPipelineId}/stages/{stageId}
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 40 — DeploymentPipelines_UpdateDeploymentPipelineStage

## 1. Renaming a stage for clarity

A team decides "Stage 2" isn't descriptive enough and wants it renamed to "Production." Updating the stage's `displayName` changes what appears for that stage going forward, without touching its workspace assignment or order.

## 2. Writing a clearer description

An administrator wants to add or improve a stage's description so new team members understand what the stage is for. Updating the stage's `description` field records that explanation on the stage itself.

## 3. Changing a stage's public flag

A pipeline owner decides the production stage should be marked public so its content can be shared more broadly, or decides an internal stage should no longer be public. Updating the stage's `isPublic` flag makes that change.
