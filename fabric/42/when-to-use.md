---
plane: Fabric
spotultra_id: "42"
operation_id: DeploymentPipelines_ListDeploymentPipelineStageItems
capability: deployment-lifecycle/pipeline-stages/list-items
method: GET
path: /v1/deploymentPipelines/{deploymentPipelineId}/stages/{stageId}/items
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 42 — DeploymentPipelines_ListDeploymentPipelineStageItems

## Use this when

- You want to see the reports, semantic models, lakehouses, or other Fabric items currently in a stage's workspace.
- You need to check when each item in a stage was last deployed.
- You're confirming which items will be updated by an upstream deployment, or which downstream items an item in this stage will update.
- You want an inventory of what's actually deployed in a specific stage before promoting content further along the pipeline.
- You're troubleshooting a deployment and need to see the current state of items in a particular stage's workspace.
