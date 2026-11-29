---
plane: PowerBI
spotultra_id: "262"
operation_id: Pipelines_GetPipelineStageArtifacts
capability: deployment-lifecycle/pipeline-stages/list-items
method: GET
path: /v1.0/myorg/pipelines/{pipelineId}/stages/{stageOrder}/artifacts
host: api.powerbi.com
is_write: false
document: disambiguation
---

# PowerBI 262 — Pipelines_GetPipelineStageArtifacts

## Commonly confused with

### Fabric 38 — DeploymentPipelines_ListDeploymentPipelineStages

This operation lists the items inside one stage's workspace; the sibling lists the pipeline's stages themselves, not their contents (on the Fabric plane).

Choose Fabric 38 when: you want the stages themselves — their names, order, and workspace assignments.
Choose this operation when: you want to see the items living inside one stage's workspace.

### Fabric 39 — DeploymentPipelines_GetDeploymentPipelineStage

This operation lists the items inside one stage's workspace; the sibling retrieves that stage's own metadata (on the Fabric plane).

Choose Fabric 39 when: you want the stage's own metadata, not the items in its workspace.
Choose this operation when: you want the content items living inside the stage's assigned workspace.

### Fabric 40 — DeploymentPipelines_UpdateDeploymentPipelineStage

This operation only reads the items in a stage's workspace; the sibling updates the stage's own display name, description, or public flag (on the Fabric plane).

Choose Fabric 40 when: you want to change the stage's own name, description, or public flag.
Choose this operation when: you want to see the content items in the stage's workspace, not change the stage's properties.

### Fabric 41 — DeploymentPipelines_AssignWorkspaceToStage

This operation lists the items already inside a stage's assigned workspace; the sibling assigns a workspace to a stage in the first place (on the Fabric plane).

Choose Fabric 41 when: you want to attach a workspace to the stage.
Choose this operation when: you want to see the items in a stage's already-assigned workspace.

### Fabric 42 — DeploymentPipelines_ListDeploymentPipelineStageItems

This is the same semantic operation (list items) issued on the Fabric plane (`api.fabric.microsoft.com`) instead of the Power BI plane.

Choose Fabric 42 when: your integration calls the Fabric REST API surface for deployment pipelines.
Choose this operation when: your integration calls the Power BI REST API surface.

### Fabric 43 — DeploymentPipelines_UnassignWorkspaceFromStage

This operation only reads the items in a stage's workspace; the sibling removes the workspace assigned to that stage (on the Fabric plane).

Choose Fabric 43 when: you want to detach the workspace currently assigned to the stage.
Choose this operation when: you only want to view the items in the stage's workspace, not change the assignment.

### PowerBI 261 — Pipelines_GetPipelineStages

This operation lists the items inside one stage's workspace; the sibling lists the pipeline's stages themselves, not their contents.

Choose PowerBI 261 when: you want the stages themselves — their order and workspace assignments.
Choose this operation when: you want the items living inside one stage's workspace.

### PowerBI 263 — Pipelines_AssignWorkspace

This operation lists the items already inside a stage's assigned workspace; the sibling assigns a workspace to a stage in the first place.

Choose PowerBI 263 when: you want to attach a workspace to the stage.
Choose this operation when: you want to see the items in a stage's already-assigned workspace.

### PowerBI 264 — Pipelines_UnassignWorkspace

This operation only reads the items in a stage's workspace; the sibling removes the workspace assigned to that stage.

Choose PowerBI 264 when: you want to detach the workspace currently assigned to the stage.
Choose this operation when: you only want to view the items in the stage's workspace, not change the assignment.
