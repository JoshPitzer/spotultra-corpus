---
plane: Fabric
spotultra_id: "38"
operation_id: DeploymentPipelines_ListDeploymentPipelineStages
capability: deployment-lifecycle/pipeline-stages/list
method: GET
path: /v1/deploymentPipelines/{deploymentPipelineId}/stages
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 38 — DeploymentPipelines_ListDeploymentPipelineStages

## 1. Reviewing a pipeline's stage layout

A deployment pipeline administrator wants a quick overview of a pipeline before making any changes — how many stages it has, their names, and their order. Listing the stages gives a complete picture in one call, without having to know each stage's ID in advance.

## 2. Finding which stages still need a workspace

Someone setting up a new deployment pipeline wants to know which stages already have a workspace assigned and which are still empty. Listing the stages shows the `workspaceId` and `workspaceName` fields only for stages that have an assignment, making the gaps obvious.

## 3. Collecting stage IDs before further work

Before updating a stage's description or assigning a workspace to it, a caller needs to know the stage's ID. Listing all the pipeline's stages surfaces every stage's ID alongside its display name, so the right one can be identified for a follow-up call.
