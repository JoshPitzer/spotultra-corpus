---
plane: Fabric
spotultra_id: "39"
operation_id: DeploymentPipelines_GetDeploymentPipelineStage
capability: deployment-lifecycle/pipeline-stages/get
method: GET
path: /v1/deploymentPipelines/{deploymentPipelineId}/stages/{stageId}
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 39 — DeploymentPipelines_GetDeploymentPipelineStage

## 1. Confirming a stage's details before editing it

An administrator has a stage ID in hand and wants to see the stage's current display name, description, and public flag before deciding what to change. Getting the single stage returns exactly that, without pulling the rest of the pipeline.

## 2. Checking whether a stage has a workspace assigned

Someone needs to know if a particular stage — say, the production stage — currently has a workspace attached. Getting that one stage's metadata shows the `workspaceId` and `workspaceName` fields if an assignment exists, or their absence if it doesn't.

## 3. Verifying a change took effect

After updating a stage's description or assigning a workspace to it, a caller wants to confirm the change is now reflected. Getting the stage by its ID returns its current state for that confirmation.
