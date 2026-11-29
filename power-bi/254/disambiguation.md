---
plane: PowerBI
spotultra_id: "254"
operation_id: Pipelines_DeletePipeline
capability: deployment-lifecycle/deployment-pipelines/delete
method: DELETE
path: /v1.0/myorg/pipelines/{pipelineId}
host: api.powerbi.com
is_write: true
document: disambiguation
---

# PowerBI 254 — Pipelines_DeletePipeline

## Commonly confused with

### Fabric 27 — DeploymentPipelines_ListDeploymentPipelines

This operation deletes an item by ID (DELETE); the sibling lists all deployment pipelines the caller can access.

Choose Fabric 27 when: the deployment pipelines that already exist need to be seen.
Choose this operation when: a specific deployment pipeline needs to be permanently removed.

### Fabric 28 — DeploymentPipelines_CreateDeploymentPipeline

This operation deletes an item by ID (DELETE); the sibling creates a new item (POST).

Choose Fabric 28 when: a new deployment pipeline needs to be brought into existence.
Choose this operation when: a specific deployment pipeline needs to be permanently removed.

### Fabric 29 — DeploymentPipelines_DeleteDeploymentPipeline

This operation is the Power BI call; the sibling is the same semantic operation (delete) issued on the Fabric plane instead, against `api.fabric.microsoft.com`.

Choose Fabric 29 when: the caller is working against the Fabric REST API surface instead of the Power BI REST API surface.
Choose this operation when: the caller is working against the Power BI REST API surface.

### Fabric 30 — DeploymentPipelines_GetDeploymentPipeline

This operation deletes an item by ID (DELETE); the sibling retrieves a single item by ID (GET).

Choose Fabric 30 when: an existing deployment pipeline's details need to be looked up without removing it.
Choose this operation when: a specific deployment pipeline needs to be permanently removed.

### Fabric 31 — DeploymentPipelines_UpdateDeploymentPipeline

This operation deletes an item by ID (DELETE); the sibling updates an existing item by ID (PATCH).

Choose Fabric 31 when: an existing deployment pipeline's name or description needs to change, not the pipeline itself removed.
Choose this operation when: a specific deployment pipeline needs to be permanently removed.

### PowerBI 45 — Pipelines_GetPipelinesAsAdmin

This operation deletes an item by ID (DELETE); the sibling lists deployment pipelines tenant-wide as a Fabric or Power BI administrator, not just the caller's own (GET).

Choose PowerBI 45 when: every deployment pipeline across the whole tenant needs to be seen, regardless of the caller's own access.
Choose this operation when: a specific deployment pipeline needs to be permanently removed.

### PowerBI 252 — Pipelines_GetPipelines

This operation deletes an item by ID (DELETE); the sibling lists all deployment pipelines the caller can access.

Choose PowerBI 252 when: the deployment pipelines that already exist need to be seen.
Choose this operation when: a specific deployment pipeline needs to be permanently removed.

### PowerBI 253 — Pipelines_CreatePipeline

This operation deletes an item by ID (DELETE); the sibling creates a new item (POST).

Choose PowerBI 253 when: a new deployment pipeline needs to be brought into existence.
Choose this operation when: a specific deployment pipeline needs to be permanently removed.

### PowerBI 255 — Pipelines_GetPipeline

This operation deletes an item by ID (DELETE); the sibling retrieves a single item by ID (GET).

Choose PowerBI 255 when: an existing deployment pipeline's details need to be looked up without removing it.
Choose this operation when: a specific deployment pipeline needs to be permanently removed.

### PowerBI 256 — Pipelines_UpdatePipeline

This operation deletes an item by ID (DELETE); the sibling updates an existing item by ID (PATCH).

Choose PowerBI 256 when: an existing deployment pipeline's name or description needs to change, not the pipeline itself removed.
Choose this operation when: a specific deployment pipeline needs to be permanently removed.
