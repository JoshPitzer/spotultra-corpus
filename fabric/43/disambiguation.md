---
plane: Fabric
spotultra_id: "43"
operation_id: DeploymentPipelines_UnassignWorkspaceFromStage
capability: deployment-lifecycle/pipeline-stages/unassign-workspace
method: POST
path: /v1/deploymentPipelines/{deploymentPipelineId}/stages/{stageId}/unassignWorkspace
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 43 — DeploymentPipelines_UnassignWorkspaceFromStage

## Commonly confused with

### Fabric 38 — DeploymentPipelines_ListDeploymentPipelineStages

This operation removes a stage's workspace assignment; the sibling lists all stages of the pipeline without changing anything.

Choose Fabric 38 when: you only want to view the pipeline's stages and their current assignments.
Choose this operation when: you want to detach a workspace from one stage.

### Fabric 39 — DeploymentPipelines_GetDeploymentPipelineStage

This operation removes a stage's workspace assignment; the sibling only retrieves a single stage's current metadata (GET), without changing it.

Choose Fabric 39 when: you only want to view a stage's current details, including whether it has a workspace.
Choose this operation when: you want to detach the workspace currently assigned to the stage.

### Fabric 40 — DeploymentPipelines_UpdateDeploymentPipelineStage

This operation removes a stage's workspace assignment; the sibling updates the stage's display name, description, or public flag — a different property of the stage entirely.

Choose Fabric 40 when: you want to change the stage's name, description, or public flag, not its workspace.
Choose this operation when: you want to detach the workspace currently assigned to the stage.

### Fabric 41 — DeploymentPipelines_AssignWorkspaceToStage

This operation detaches the workspace currently assigned to a stage; the sibling attaches a workspace to a stage — the opposite action.

Choose Fabric 41 when: you want to attach a workspace to a stage.
Choose this operation when: you want to remove the workspace currently assigned to the stage.

### Fabric 42 — DeploymentPipelines_ListDeploymentPipelineStageItems

This operation removes the workspace assigned to a stage; the sibling lists the Fabric items inside that assigned workspace, without changing anything.

Choose Fabric 42 when: you want to see the content items in a stage's assigned workspace.
Choose this operation when: you want to detach the workspace from the stage.

### PowerBI 264 — Pipelines_UnassignWorkspace

This is the same semantic operation (unassign workspace) issued on the Power BI plane (`api.powerbi.com`) instead of the Fabric plane.

Choose PowerBI 264 when: your integration calls the Power BI REST API surface for deployment pipelines.
Choose this operation when: your integration calls the Fabric REST API surface.

### PowerBI 261 — Pipelines_GetPipelineStages

This operation removes a stage's workspace assignment; the sibling (on the Power BI plane) lists all stages of the pipeline without changing anything.

Choose PowerBI 261 when: you only want to view the pipeline's stages via the Power BI REST API surface.
Choose this operation when: you want to detach a workspace from one stage.

### PowerBI 262 — Pipelines_GetPipelineStageArtifacts

This operation removes a stage's workspace assignment; the sibling (on the Power BI plane) lists the items inside a stage's assigned workspace, without changing anything.

Choose PowerBI 262 when: you want to see the content items in a stage's assigned workspace.
Choose this operation when: you want to detach the workspace from the stage.

### PowerBI 263 — Pipelines_AssignWorkspace

This operation detaches the workspace currently assigned to a stage; the sibling (on the Power BI plane) attaches a workspace to a stage — the opposite action.

Choose PowerBI 263 when: you want to attach a workspace to a stage via the Power BI REST API surface.
Choose this operation when: you want to remove the workspace currently assigned to the stage.
