---
plane: Fabric
spotultra_id: "40"
operation_id: DeploymentPipelines_UpdateDeploymentPipelineStage
capability: deployment-lifecycle/pipeline-stages/update
method: PATCH
path: /v1/deploymentPipelines/{deploymentPipelineId}/stages/{stageId}
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 40 — DeploymentPipelines_UpdateDeploymentPipelineStage

## Commonly confused with

### Fabric 38 — DeploymentPipelines_ListDeploymentPipelineStages

This operation updates one existing stage's properties; the sibling lists all stages of the pipeline without changing anything.

Choose Fabric 38 when: you only want to view the pipeline's stages.
Choose this operation when: you want to change a stage's display name, description, or public flag.

### Fabric 39 — DeploymentPipelines_GetDeploymentPipelineStage

This operation updates a stage's properties; the sibling only retrieves a single stage's current metadata (GET).

Choose Fabric 39 when: you only want to read a stage's current state, not change it.
Choose this operation when: you want to change the stage's display name, description, or public flag.

### Fabric 41 — DeploymentPipelines_AssignWorkspaceToStage

This operation updates a stage's display name, description, or public flag; the sibling assigns a workspace to a stage — a different property of the stage entirely.

Choose Fabric 41 when: you want to attach a workspace to the stage.
Choose this operation when: you want to change the stage's name, description, or public flag, not its workspace.

### Fabric 42 — DeploymentPipelines_ListDeploymentPipelineStageItems

This operation updates the stage's own properties; the sibling lists the Fabric items inside the workspace assigned to that stage, without changing anything.

Choose Fabric 42 when: you want to see the content items in the stage's workspace.
Choose this operation when: you want to change the stage's own display name, description, or public flag.

### Fabric 43 — DeploymentPipelines_UnassignWorkspaceFromStage

This operation updates a stage's display name, description, or public flag; the sibling removes the workspace assigned to the stage — a different property of the stage entirely.

Choose Fabric 43 when: you want to detach the workspace currently assigned to the stage.
Choose this operation when: you want to change the stage's name, description, or public flag, not its workspace.

### PowerBI 261 — Pipelines_GetPipelineStages

This operation updates one stage's properties on the Fabric plane; the sibling lists all stages of the pipeline on the Power BI plane. Power BI's REST API surface has no equivalent update operation for a pipeline stage.

Choose PowerBI 261 when: you only want to view the pipeline's stages via the Power BI REST API surface.
Choose this operation when: you want to change a stage's display name, description, or public flag.

### PowerBI 262 — Pipelines_GetPipelineStageArtifacts

This operation updates a stage's properties; the sibling (on the Power BI plane) lists the items present in one deployment-pipeline stage, without changing anything.

Choose PowerBI 262 when: you want the Power BI items inside a stage's workspace.
Choose this operation when: you want to change the stage's own name, description, or public flag.

### PowerBI 263 — Pipelines_AssignWorkspace

This operation updates a stage's display name, description, or public flag; the sibling (on the Power BI plane) assigns a workspace to a stage — a different property entirely.

Choose PowerBI 263 when: you want to attach a workspace to the stage via the Power BI REST API surface.
Choose this operation when: you want to change the stage's name, description, or public flag, not its workspace.

### PowerBI 264 — Pipelines_UnassignWorkspace

This operation updates a stage's display name, description, or public flag; the sibling (on the Power BI plane) removes the workspace assigned to a stage — a different property entirely.

Choose PowerBI 264 when: you want to detach the workspace currently assigned to the stage via the Power BI REST API surface.
Choose this operation when: you want to change the stage's name, description, or public flag, not its workspace.
