---
plane: Fabric
spotultra_id: "33"
operation_id: DeploymentPipelines_ListDeploymentPipelineOperations
capability: deployment-lifecycle/pipeline-operations/list
method: GET
path: /v1/deploymentPipelines/{deploymentPipelineId}/operations
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 33 — DeploymentPipelines_ListDeploymentPipelineOperations

## Use this when

- You want to see the recent history of deployments that have run on a deployment pipeline.
- You need to check whether the last few deployments to a pipeline succeeded or failed.
- You want to review who deployed content through a pipeline and when.
- You're building an audit trail of deployment activity across a pipeline's stages.
- You want a summary of how many items were new, changed, or unchanged in recent deployments before deciding whether to review them further.
- You need to page back through older deployment history beyond the most recent operations.
