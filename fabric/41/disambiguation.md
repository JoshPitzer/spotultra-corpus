---
plane: Fabric
spotultra_id: "41"
operation_id: DeploymentPipelines_AssignWorkspaceToStage
capability: deployment-lifecycle/pipeline-stages/assign-workspace
method: POST
path: /v1/deploymentPipelines/{deploymentPipelineId}/stages/{stageId}/assignWorkspace
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 41 — DeploymentPipelines_AssignWorkspaceToStage

## Commonly confused with

### Fabric 38 — DeploymentPipelines_ListDeploymentPipelineStages

This operation assigns a workspace to a stage; the sibling lists all stages of the pipeline without changing anything.

Choose Fabric 38 when: you only want to view the pipeline's stages and their current assignments.
Choose this operation when: you want to attach a workspace to one stage.

### Fabric 39 — DeploymentPipelines_GetDeploymentPipelineStage

This operation assigns a workspace to a stage; the sibling only retrieves a single stage's current metadata (GET).

Choose Fabric 39 when: you only want to view a stage's current details, including whether it already has a workspace.
Choose this operation when: you want to attach a workspace to the stage.

### Fabric 40 — DeploymentPipelines_UpdateDeploymentPipelineStage

This operation assigns a workspace to a stage; the sibling updates the stage's display name, description, or public flag — a different property of the stage entirely.

Choose Fabric 40 when: you want to change the stage's name, description, or public flag, not its workspace.
Choose this operation when: you want to attach a workspace to the stage.

### Fabric 42 — DeploymentPipelines_ListDeploymentPipelineStageItems

This operation assigns a workspace to a stage; the sibling lists the Fabric items already inside the workspace assigned to that stage, without changing anything.

Choose Fabric 42 when: you want to see the content items in a stage's already-assigned workspace.
Choose this operation when: you want to attach a workspace to the stage in the first place.

### Fabric 43 — DeploymentPipelines_UnassignWorkspaceFromStage

This operation attaches a workspace to a stage; the sibling detaches the workspace currently assigned to a stage — the opposite action.

Choose Fabric 43 when: you want to remove the workspace currently assigned to the stage.
Choose this operation when: you want to attach a workspace to the stage.

### PowerBI 263 — Pipelines_AssignWorkspace

This is the same semantic operation (assign workspace) issued on the Power BI plane (`api.powerbi.com`) instead of the Fabric plane.

Choose PowerBI 263 when: your integration calls the Power BI REST API surface for deployment pipelines.
Choose this operation when: your integration calls the Fabric REST API surface.

### PowerBI 261 — Pipelines_GetPipelineStages

This operation assigns a workspace to a stage; the sibling (on the Power BI plane) lists all stages of the pipeline without changing anything.

Choose PowerBI 261 when: you only want to view the pipeline's stages via the Power BI REST API surface.
Choose this operation when: you want to attach a workspace to one stage.

### PowerBI 262 — Pipelines_GetPipelineStageArtifacts

This operation assigns a workspace to a stage; the sibling (on the Power BI plane) lists the items already inside a stage's assigned workspace, without changing anything.

Choose PowerBI 262 when: you want to see the content items in a stage's already-assigned workspace.
Choose this operation when: you want to attach a workspace to the stage.

### PowerBI 264 — Pipelines_UnassignWorkspace

This operation attaches a workspace to a stage; the sibling (on the Power BI plane) detaches the workspace currently assigned to a stage — the opposite action.

Choose PowerBI 264 when: you want to remove the workspace currently assigned to the stage via the Power BI REST API surface.
Choose this operation when: you want to attach a workspace to the stage.
