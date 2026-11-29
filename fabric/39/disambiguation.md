---
plane: Fabric
spotultra_id: "39"
operation_id: DeploymentPipelines_GetDeploymentPipelineStage
capability: deployment-lifecycle/pipeline-stages/get
method: GET
path: /v1/deploymentPipelines/{deploymentPipelineId}/stages/{stageId}
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 39 — DeploymentPipelines_GetDeploymentPipelineStage

## Commonly confused with

### Fabric 38 — DeploymentPipelines_ListDeploymentPipelineStages

This operation retrieves a single stage by its ID; the sibling lists all stages of the pipeline.

Choose Fabric 38 when: you don't yet know which stage ID you want, or need to see the whole pipeline's stages at once.
Choose this operation when: you already have the stage ID and want just that one stage.

### Fabric 40 — DeploymentPipelines_UpdateDeploymentPipelineStage

This operation only reads a stage's current metadata; the sibling updates a stage's properties by its ID (PATCH).

Choose Fabric 40 when: you want to change a stage's display name, description, or public flag.
Choose this operation when: you only want to read the stage's current state.

### Fabric 41 — DeploymentPipelines_AssignWorkspaceToStage

This operation retrieves a single stage's metadata; the sibling assigns a workspace to that stage.

Choose Fabric 41 when: you want to attach a workspace to a stage that doesn't yet have one.
Choose this operation when: you only want to view the stage's current details, including whether it has a workspace.

### Fabric 42 — DeploymentPipelines_ListDeploymentPipelineStageItems

This operation retrieves the stage's own metadata; the sibling lists the Fabric items (reports, semantic models, lakehouses, and so on) inside the workspace assigned to that stage.

Choose Fabric 42 when: you want the content items living inside the stage's assigned workspace.
Choose this operation when: you want the stage's own metadata, not the items in its workspace.

### Fabric 43 — DeploymentPipelines_UnassignWorkspaceFromStage

This operation only reads a stage's current metadata; the sibling removes the workspace currently assigned to that stage.

Choose Fabric 43 when: you want to detach the workspace from the stage.
Choose this operation when: you only want to view the stage's current state, not change it.

### PowerBI 261 — Pipelines_GetPipelineStages

This operation retrieves a single stage by ID; the sibling (on the Power BI plane) lists all stages of the pipeline.

Choose PowerBI 261 when: you don't yet know which stage you want, or your integration calls the Power BI REST API surface for the full stage list.
Choose this operation when: you already have the stage ID and want just that one stage, via the Fabric REST API surface.

### PowerBI 262 — Pipelines_GetPipelineStageArtifacts

This operation retrieves the stage's own metadata; the sibling (on the Power BI plane) lists the items present in that stage.

Choose PowerBI 262 when: you want the Power BI items inside the stage's workspace.
Choose this operation when: you want the stage's own metadata.

### PowerBI 263 — Pipelines_AssignWorkspace

This operation retrieves a single stage's metadata; the sibling (on the Power BI plane) assigns a workspace to that stage.

Choose PowerBI 263 when: you want to attach a workspace to the stage using the Power BI REST API surface.
Choose this operation when: you only want to view the stage's current details.

### PowerBI 264 — Pipelines_UnassignWorkspace

This operation only reads a stage's current metadata; the sibling (on the Power BI plane) removes the workspace assigned to that stage.

Choose PowerBI 264 when: you want to detach the workspace from the stage using the Power BI REST API surface.
Choose this operation when: you only want to view the stage's current state, not change it.
