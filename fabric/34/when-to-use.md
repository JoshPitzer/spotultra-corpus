---
plane: Fabric
spotultra_id: "34"
operation_id: DeploymentPipelines_GetDeploymentPipelineOperation
capability: deployment-lifecycle/pipeline-operations/get
method: GET
path: /v1/deploymentPipelines/{deploymentPipelineId}/operations/{operationId}
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 34 — DeploymentPipelines_GetDeploymentPipelineOperation

## Use this when

- You already know which deployment operation you care about and need its full details.
- You want to see exactly which items were deployed, and whether each one was new, changed, or identical to the target.
- A deployment failed and you need to find out which specific item's deployment step caused the failure.
- You want to check whether a deployment is still running, and poll its current status until it finishes.
- You need the deployment execution plan — the ordered, item-by-item breakdown of what a deployment did.
- You're investigating one particular promotion between pipeline stages after the fact.
