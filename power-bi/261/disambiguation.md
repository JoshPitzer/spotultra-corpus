---
plane: PowerBI
spotultra_id: "261"
operation_id: Pipelines_GetPipelineStages
capability: deployment-lifecycle/pipeline-stages/list
method: GET
path: /v1.0/myorg/pipelines/{pipelineId}/stages
host: api.powerbi.com
is_write: false
document: disambiguation
---

# PowerBI 261 — Pipelines_GetPipelineStages

## Commonly confused with

### Fabric 38 — DeploymentPipelines_ListDeploymentPipelineStages

This is the same semantic operation (list stages) issued on the Fabric plane (`api.fabric.microsoft.com`) instead of the Power BI plane.

Choose Fabric 38 when: your integration calls the Fabric REST API surface for deployment pipelines.
Choose this operation when: your integration calls the Power BI REST API surface.

### Fabric 39 — DeploymentPipelines_GetDeploymentPipelineStage

This operation lists all stages of a pipeline; the sibling retrieves a single stage by its ID (on the Fabric plane).

Choose Fabric 39 when: you already know the specific stage ID and only need that one stage's metadata.
Choose this operation when: you need to see all of a pipeline's stages.

### Fabric 40 — DeploymentPipelines_UpdateDeploymentPipelineStage

This operation lists all stages of a pipeline; the sibling updates the properties of one existing stage (on the Fabric plane).

Choose Fabric 40 when: you want to change a stage's display name, description, or public flag.
Choose this operation when: you only want to read the current stage list, not change anything.

### Fabric 41 — DeploymentPipelines_AssignWorkspaceToStage

This operation lists all stages of a pipeline; the sibling assigns a workspace to one deployment pipeline stage (on the Fabric plane).

Choose Fabric 41 when: you want to attach a workspace to a stage that doesn't yet have one.
Choose this operation when: you only want to view the stages and their current workspace assignments.

### Fabric 42 — DeploymentPipelines_ListDeploymentPipelineStageItems

This operation lists the pipeline's stages themselves; the sibling lists the items present in one deployment-pipeline stage (on the Fabric plane).

Choose Fabric 42 when: you want to see the content items living in a specific stage's workspace.
Choose this operation when: you want the stages themselves, not the items inside them.

### Fabric 43 — DeploymentPipelines_UnassignWorkspaceFromStage

This operation lists all stages of a pipeline; the sibling removes the workspace assigned to one stage (on the Fabric plane).

Choose Fabric 43 when: you want to detach a workspace from a stage.
Choose this operation when: you only want to view the stages and their assignments, not change them.

### PowerBI 262 — Pipelines_GetPipelineStageArtifacts

This operation lists the pipeline's stages themselves; the sibling lists the items present in one deployment-pipeline stage.

Choose PowerBI 262 when: you want the Power BI items inside a specific stage's workspace, not the stage list.
Choose this operation when: you want the stages themselves.

### PowerBI 263 — Pipelines_AssignWorkspace

This operation lists all stages of a pipeline; the sibling assigns a workspace to one deployment pipeline stage.

Choose PowerBI 263 when: you want to attach a workspace to a stage that doesn't yet have one.
Choose this operation when: you only want to view the stages and their current workspace assignments.

### PowerBI 264 — Pipelines_UnassignWorkspace

This operation lists all stages of a pipeline; the sibling removes the workspace assigned to one stage.

Choose PowerBI 264 when: you want to detach a workspace from a stage.
Choose this operation when: you only want to view the stages and their assignments, not change them.
