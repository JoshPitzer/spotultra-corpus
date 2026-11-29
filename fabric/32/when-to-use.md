---
plane: Fabric
spotultra_id: "32"
operation_id: DeploymentPipelines_DeployStageContent
capability: deployment-lifecycle/deploy-pipeline/deploy-stage-content
method: POST
path: /v1/deploymentPipelines/{deploymentPipelineId}/deploy
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 32 — DeploymentPipelines_DeployStageContent

## Use this when

- Development work in a Fabric deployment pipeline stage is ready to move forward into the next stage, such as promoting content from Development into Test.
- A tested set of Fabric items in Test needs to be pushed into Production so the wider organization can consume it.
- All the supported items currently sitting in a pipeline stage should be carried forward together, without picking through them individually.
- Only a specific, chosen handful of items from a stage need to move to the next stage, leaving the rest behind for now.
- A newly created target stage has no workspace assigned yet, and the deployment itself should provision that workspace as part of moving content into it.
- A deployment needs a written note attached, describing what was promoted and why, for later reference.
- Content needs to be moved backward into an earlier, empty stage — for example, restoring a clean starting point.
