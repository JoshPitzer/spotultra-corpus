---
plane: Fabric
spotultra_id: "31"
operation_id: DeploymentPipelines_UpdateDeploymentPipeline
capability: deployment-lifecycle/deployment-pipelines/update
method: PATCH
path: /v1/deploymentPipelines/{deploymentPipelineId}
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 31 — DeploymentPipelines_UpdateDeploymentPipeline

## Commonly confused with

### Fabric 27 — DeploymentPipelines_ListDeploymentPipelines

This operation updates an existing deployment pipeline's display name and/or description by ID (PATCH); the sibling lists all deployment pipelines the caller can access.

Choose Fabric 27 when: the deployment pipelines that already exist need to be seen.
Choose this operation when: an existing deployment pipeline's name or description needs to change.

### Fabric 28 — DeploymentPipelines_CreateDeploymentPipeline

This operation updates an existing deployment pipeline by ID (PATCH); the sibling creates a new deployment pipeline (POST).

Choose Fabric 28 when: a new deployment pipeline needs to be brought into existence.
Choose this operation when: an existing deployment pipeline's name or description needs to change.

### Fabric 29 — DeploymentPipelines_DeleteDeploymentPipeline

This operation updates an existing deployment pipeline by ID (PATCH); the sibling deletes an existing deployment pipeline by ID (DELETE).

Choose Fabric 29 when: a specific deployment pipeline needs to be permanently removed.
Choose this operation when: an existing deployment pipeline's name or description needs to change, not the pipeline itself removed.

### Fabric 30 — DeploymentPipelines_GetDeploymentPipeline

This operation updates an existing deployment pipeline by ID (PATCH); the sibling retrieves the metadata of one existing deployment pipeline by ID (GET), without changing it.

Choose Fabric 30 when: an existing deployment pipeline's details need to be looked up, not changed.
Choose this operation when: an existing deployment pipeline's name or description needs to change.

### PowerBI 45 — Pipelines_GetPipelinesAsAdmin

This operation updates an existing deployment pipeline by ID (PATCH); the sibling lists deployment pipelines tenant-wide as a Fabric or Power BI administrator, not just the caller's own (GET).

Choose PowerBI 45 when: every deployment pipeline across the whole tenant needs to be seen, regardless of the caller's own access.
Choose this operation when: an existing deployment pipeline's name or description needs to change.

### PowerBI 252 — Pipelines_GetPipelines

This operation updates an existing deployment pipeline by ID (PATCH); the sibling lists all deployment pipelines the caller can access.

Choose PowerBI 252 when: the deployment pipelines that already exist need to be seen, on the Power BI plane.
Choose this operation when: an existing deployment pipeline's name or description needs to change.

### PowerBI 253 — Pipelines_CreatePipeline

This operation updates an existing deployment pipeline by ID (PATCH); the sibling creates a new deployment pipeline (POST).

Choose PowerBI 253 when: a new deployment pipeline needs to be brought into existence on the Power BI plane.
Choose this operation when: an existing deployment pipeline's name or description needs to change.

### PowerBI 254 — Pipelines_DeletePipeline

This operation updates an existing deployment pipeline by ID (PATCH); the sibling deletes an existing deployment pipeline by ID (DELETE).

Choose PowerBI 254 when: a specific deployment pipeline needs to be permanently removed on the Power BI plane.
Choose this operation when: an existing deployment pipeline's name or description needs to change, not the pipeline itself removed.

### PowerBI 255 — Pipelines_GetPipeline

This operation updates an existing deployment pipeline by ID (PATCH); the sibling retrieves one existing deployment pipeline by ID (GET), without changing it.

Choose PowerBI 255 when: an existing deployment pipeline's details need to be looked up, not changed, on the Power BI plane.
Choose this operation when: an existing deployment pipeline's name or description needs to change.

### PowerBI 256 — Pipelines_UpdatePipeline

This operation is the Fabric call; the sibling is the same semantic operation (update) issued on the Power BI plane instead, against `api.powerbi.com`.

Choose PowerBI 256 when: the caller is working against the Power BI REST API surface instead of the Fabric REST API surface.
Choose this operation when: the caller is working against the Fabric REST API surface.
