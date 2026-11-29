---
plane: Fabric
spotultra_id: "29"
operation_id: DeploymentPipelines_DeleteDeploymentPipeline
capability: deployment-lifecycle/deployment-pipelines/delete
method: DELETE
path: /v1/deploymentPipelines/{deploymentPipelineId}
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 29 — DeploymentPipelines_DeleteDeploymentPipeline

## Commonly confused with

### Fabric 27 — DeploymentPipelines_ListDeploymentPipelines

This operation deletes one deployment pipeline by ID (DELETE); the sibling lists all deployment pipelines the caller can access.

Choose Fabric 27 when: the deployment pipelines that already exist need to be seen.
Choose this operation when: a specific deployment pipeline needs to be permanently removed.

### Fabric 28 — DeploymentPipelines_CreateDeploymentPipeline

This operation deletes one deployment pipeline by ID (DELETE); the sibling creates a new deployment pipeline (POST).

Choose Fabric 28 when: a new deployment pipeline needs to be brought into existence.
Choose this operation when: a specific deployment pipeline needs to be permanently removed.

### Fabric 30 — DeploymentPipelines_GetDeploymentPipeline

This operation deletes one deployment pipeline by ID (DELETE); the sibling retrieves the metadata of one existing deployment pipeline by ID (GET).

Choose Fabric 30 when: an existing deployment pipeline's details need to be looked up without removing it.
Choose this operation when: a specific deployment pipeline needs to be permanently removed.

### Fabric 31 — DeploymentPipelines_UpdateDeploymentPipeline

This operation deletes one deployment pipeline by ID (DELETE); the sibling changes the display name and/or description of one existing deployment pipeline by ID (PATCH).

Choose Fabric 31 when: an existing deployment pipeline's name or description needs to change, not the pipeline itself removed.
Choose this operation when: a specific deployment pipeline needs to be permanently removed.

### PowerBI 45 — Pipelines_GetPipelinesAsAdmin

This operation deletes one deployment pipeline by ID (DELETE); the sibling lists deployment pipelines tenant-wide as a Fabric or Power BI administrator, not just the caller's own (GET).

Choose PowerBI 45 when: every deployment pipeline across the whole tenant needs to be seen, regardless of the caller's own access.
Choose this operation when: a specific deployment pipeline needs to be permanently removed.

### PowerBI 252 — Pipelines_GetPipelines

This operation deletes one deployment pipeline by ID (DELETE); the sibling lists all deployment pipelines the caller can access.

Choose PowerBI 252 when: the deployment pipelines that already exist need to be seen, on the Power BI plane.
Choose this operation when: a specific deployment pipeline needs to be permanently removed.

### PowerBI 253 — Pipelines_CreatePipeline

This operation deletes one deployment pipeline by ID (DELETE); the sibling creates a new deployment pipeline (POST).

Choose PowerBI 253 when: a new deployment pipeline needs to be brought into existence on the Power BI plane.
Choose this operation when: a specific deployment pipeline needs to be permanently removed.

### PowerBI 254 — Pipelines_DeletePipeline

This operation is the Fabric call; the sibling is the same semantic operation (delete) issued on the Power BI plane instead, against `api.powerbi.com`.

Choose PowerBI 254 when: the caller is working against the Power BI REST API surface instead of the Fabric REST API surface.
Choose this operation when: the caller is working against the Fabric REST API surface.

### PowerBI 255 — Pipelines_GetPipeline

This operation deletes one deployment pipeline by ID (DELETE); the sibling retrieves one existing deployment pipeline by ID (GET).

Choose PowerBI 255 when: an existing deployment pipeline's details need to be looked up without removing it on the Power BI plane.
Choose this operation when: a specific deployment pipeline needs to be permanently removed.

### PowerBI 256 — Pipelines_UpdatePipeline

This operation deletes one deployment pipeline by ID (DELETE); the sibling changes the display name and/or description of one existing deployment pipeline by ID (PATCH).

Choose PowerBI 256 when: an existing deployment pipeline's name or description needs to change on the Power BI plane, not the pipeline itself removed.
Choose this operation when: a specific deployment pipeline needs to be permanently removed.
