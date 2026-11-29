---
plane: PowerBI
spotultra_id: "264"
operation_id: Pipelines_UnassignWorkspace
capability: deployment-lifecycle/pipeline-stages/unassign-workspace
method: POST
path: /v1.0/myorg/pipelines/{pipelineId}/stages/{stageOrder}/unassignWorkspace
host: api.powerbi.com
is_write: true
document: disambiguation
---

# PowerBI 264 — Pipelines_UnassignWorkspace

## Commonly confused with

### Fabric 38 — DeploymentPipelines_ListDeploymentPipelineStages

This operation removes a stage's workspace assignment; the sibling lists all stages of the pipeline without changing anything (on the Fabric plane).

Choose Fabric 38 when: you only want to view the pipeline's stages and their current assignments.
Choose this operation when: you want to detach a workspace from one stage.

### Fabric 39 — DeploymentPipelines_GetDeploymentPipelineStage

This operation removes a stage's workspace assignment; the sibling only retrieves a single stage's current metadata (on the Fabric plane), without changing it.

Choose Fabric 39 when: you only want to view a stage's current details, including whether it has a workspace.
Choose this operation when: you want to detach the workspace currently assigned to the stage.

### Fabric 40 — DeploymentPipelines_UpdateDeploymentPipelineStage

This operation removes a stage's workspace assignment; the sibling updates the stage's display name, description, or public flag (on the Fabric plane) — a different property of the stage entirely.

Choose Fabric 40 when: you want to change the stage's name, description, or public flag, not its workspace.
Choose this operation when: you want to detach the workspace currently assigned to the stage.

### Fabric 41 — DeploymentPipelines_AssignWorkspaceToStage

This operation detaches the workspace currently assigned to a stage; the sibling attaches a workspace to a stage (on the Fabric plane) — the opposite action.

Choose Fabric 41 when: you want to attach a workspace to a stage.
Choose this operation when: you want to remove the workspace currently assigned to the stage.

### Fabric 42 — DeploymentPipelines_ListDeploymentPipelineStageItems

This operation removes the workspace assigned to a stage; the sibling lists the Fabric items inside that assigned workspace (on the Fabric plane), without changing anything.

Choose Fabric 42 when: you want to see the content items in a stage's assigned workspace.
Choose this operation when: you want to detach the workspace from the stage.

### Fabric 43 — DeploymentPipelines_UnassignWorkspaceFromStage

This is the same semantic operation (unassign workspace) issued on the Fabric plane (`api.fabric.microsoft.com`) instead of the Power BI plane.

Choose Fabric 43 when: your integration calls the Fabric REST API surface for deployment pipelines.
Choose this operation when: your integration calls the Power BI REST API surface.

### PowerBI 261 — Pipelines_GetPipelineStages

This operation removes a stage's workspace assignment; the sibling lists all stages of the pipeline without changing anything.

Choose PowerBI 261 when: you only want to view the pipeline's stages and their current assignments.
Choose this operation when: you want to detach a workspace from one stage.

### PowerBI 262 — Pipelines_GetPipelineStageArtifacts

This operation removes a stage's workspace assignment; the sibling lists the items inside a stage's assigned workspace, without changing anything.

Choose PowerBI 262 when: you want to see the content items in a stage's assigned workspace.
Choose this operation when: you want to detach the workspace from the stage.

### PowerBI 263 — Pipelines_AssignWorkspace

This operation detaches the workspace currently assigned to a stage; the sibling attaches a workspace to a stage — the opposite action.

Choose PowerBI 263 when: you want to attach a workspace to a stage.
Choose this operation when: you want to remove the workspace currently assigned to the stage.
