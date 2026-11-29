---
plane: Fabric
spotultra_id: "41"
operation_id: DeploymentPipelines_AssignWorkspaceToStage
capability: deployment-lifecycle/pipeline-stages/assign-workspace
method: POST
path: /v1/deploymentPipelines/{deploymentPipelineId}/stages/{stageId}/assignWorkspace
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 41 — DeploymentPipelines_AssignWorkspaceToStage

## 1. Connecting a workspace when setting up a new pipeline

A team has just created a deployment pipeline with development, test, and production stages, none of which have a workspace yet. They assign their development workspace to the development stage so content can start flowing through the pipeline.

## 2. Filling a gap left by an unassigned stage

An administrator notices that the production stage of an existing pipeline has no workspace attached. They assign the intended production workspace to that stage so deployments to production can proceed.

## 3. Reattaching after moving to a new workspace

A team retires an old test workspace and creates a replacement. Once the old workspace has been unassigned from the test stage, they assign the new workspace to that same stage so testing can continue.
