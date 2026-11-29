---
plane: Fabric
spotultra_id: "41"
operation_id: DeploymentPipelines_AssignWorkspaceToStage
capability: deployment-lifecycle/pipeline-stages/assign-workspace
method: POST
path: /v1/deploymentPipelines/{deploymentPipelineId}/stages/{stageId}/assignWorkspace
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 41 — DeploymentPipelines_AssignWorkspaceToStage

## Use this when

- You're setting up a new deployment pipeline and need to connect a workspace to one of its empty stages.
- You want to attach the development, test, or production workspace to the matching pipeline stage.
- A stage in your pipeline currently has no workspace, and you're ready to give it one.
- You're reorganizing which workspace serves a particular stage and need to attach a new one after removing the old assignment.
- You want a stage's content and deployments going forward to flow through a specific workspace.
