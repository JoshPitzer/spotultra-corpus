---
plane: Fabric
spotultra_id: "29"
operation_id: DeploymentPipelines_DeleteDeploymentPipeline
capability: deployment-lifecycle/deployment-pipelines/delete
method: DELETE
path: /v1/deploymentPipelines/{deploymentPipelineId}
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 29 — DeploymentPipelines_DeleteDeploymentPipeline

## Use this when

- You want to permanently remove a deployment pipeline you no longer use.
- A project has wound down and its deployment pipeline is no longer needed.
- You're cleaning up unused or duplicate deployment pipelines from your tenant.
- You need to retire a deployment pipeline that was created by mistake.
- You're consolidating release processes and an old pipeline needs to go away for good.
