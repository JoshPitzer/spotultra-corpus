---
plane: Fabric
spotultra_id: "40"
operation_id: DeploymentPipelines_UpdateDeploymentPipelineStage
capability: deployment-lifecycle/pipeline-stages/update
method: PATCH
path: /v1/deploymentPipelines/{deploymentPipelineId}/stages/{stageId}
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 40 — DeploymentPipelines_UpdateDeploymentPipelineStage

## Use this when

- You want to rename a deployment pipeline stage to something more descriptive.
- You need to update a stage's description so it explains its purpose more clearly.
- You want to mark a stage as public, or turn off its public flag.
- You're standardizing stage naming or descriptions across a pipeline and need to edit an existing stage's properties.
- You want to correct a typo or outdated wording in a stage's display name or description.
