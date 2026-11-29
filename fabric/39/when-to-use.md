---
plane: Fabric
spotultra_id: "39"
operation_id: DeploymentPipelines_GetDeploymentPipelineStage
capability: deployment-lifecycle/pipeline-stages/get
method: GET
path: /v1/deploymentPipelines/{deploymentPipelineId}/stages/{stageId}
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 39 — DeploymentPipelines_GetDeploymentPipelineStage

## Use this when

- You already know a specific stage's ID and want its current details in one call.
- You want to check whether a particular stage currently has a workspace assigned.
- You need to confirm a stage's display name, description, or public flag before making a change to it.
- You're refreshing the details for one stage after an earlier update, to confirm what took effect.
- You want to look up a single stage without pulling the whole pipeline's stage list.
