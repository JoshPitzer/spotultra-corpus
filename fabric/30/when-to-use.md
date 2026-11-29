---
plane: Fabric
spotultra_id: "30"
operation_id: DeploymentPipelines_GetDeploymentPipeline
capability: deployment-lifecycle/deployment-pipelines/get
method: GET
path: /v1/deploymentPipelines/{deploymentPipelineId}
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 30 — DeploymentPipelines_GetDeploymentPipeline

## Use this when

- You already know a deployment pipeline's ID and want its full details.
- You want to see which workspace is assigned to each stage of a specific deployment pipeline.
- You need to confirm a deployment pipeline's display name and description before making a change to it.
- You're checking whether a particular stage of a deployment pipeline is marked public.
- You want to review one deployment pipeline's stage order and setup before promoting content through it.
