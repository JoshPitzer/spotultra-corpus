---
plane: PowerBI
spotultra_id: "253"
operation_id: Pipelines_CreatePipeline
capability: deployment-lifecycle/deployment-pipelines/create
method: POST
path: /v1.0/myorg/pipelines
host: api.powerbi.com
is_write: true
document: disambiguation
---

# PowerBI 253 — Pipelines_CreatePipeline

## Commonly confused with

### Fabric 27 — DeploymentPipelines_ListDeploymentPipelines

This operation creates a new deployment pipeline (POST); the sibling lists all deployment pipelines the caller can access.

Choose Fabric 27 when: the deployment pipelines that already exist need to be seen.
Choose this operation when: a new deployment pipeline needs to be brought into existence.

### Fabric 28 — DeploymentPipelines_CreateDeploymentPipeline

This operation is the Power BI call; the sibling is the same semantic operation (create) issued on the Fabric plane instead, against `api.fabric.microsoft.com`.

Choose Fabric 28 when: the caller is working against the Fabric REST API surface instead of the Power BI REST API surface.
Choose this operation when: the caller is working against the Power BI REST API surface.

### Fabric 29 — DeploymentPipelines_DeleteDeploymentPipeline

This operation creates a new deployment pipeline (POST); the sibling deletes an item by ID (DELETE).

Choose Fabric 29 when: a specific deployment pipeline needs to be permanently removed.
Choose this operation when: a new deployment pipeline needs to be brought into existence.

### Fabric 30 — DeploymentPipelines_GetDeploymentPipeline

This operation creates a new deployment pipeline (POST); the sibling retrieves a single item by ID (GET).

Choose Fabric 30 when: an existing deployment pipeline's details need to be looked up.
Choose this operation when: a new deployment pipeline needs to be brought into existence.

### Fabric 31 — DeploymentPipelines_UpdateDeploymentPipeline

This operation creates a new deployment pipeline (POST); the sibling updates an existing item by ID (PATCH).

Choose Fabric 31 when: an existing deployment pipeline's name or description needs to change.
Choose this operation when: a new deployment pipeline needs to be brought into existence.

### PowerBI 45 — Pipelines_GetPipelinesAsAdmin

This operation creates a new deployment pipeline (POST); the sibling lists deployment pipelines tenant-wide as a Fabric or Power BI administrator, not just the caller's own (GET).

Choose PowerBI 45 when: every deployment pipeline across the whole tenant needs to be seen, regardless of the caller's own access.
Choose this operation when: a new deployment pipeline needs to be brought into existence.

### PowerBI 252 — Pipelines_GetPipelines

This operation creates a new deployment pipeline (POST); the sibling lists all deployment pipelines the caller can access.

Choose PowerBI 252 when: the deployment pipelines that already exist need to be seen.
Choose this operation when: a new deployment pipeline needs to be brought into existence.

### PowerBI 254 — Pipelines_DeletePipeline

This operation creates a new deployment pipeline (POST); the sibling deletes an item by ID (DELETE).

Choose PowerBI 254 when: a specific deployment pipeline needs to be permanently removed.
Choose this operation when: a new deployment pipeline needs to be brought into existence.

### PowerBI 255 — Pipelines_GetPipeline

This operation creates a new deployment pipeline (POST); the sibling retrieves a single item by ID (GET).

Choose PowerBI 255 when: an existing deployment pipeline's details need to be looked up.
Choose this operation when: a new deployment pipeline needs to be brought into existence.

### PowerBI 256 — Pipelines_UpdatePipeline

This operation creates a new deployment pipeline (POST); the sibling updates an existing item by ID (PATCH).

Choose PowerBI 256 when: an existing deployment pipeline's name or description needs to change.
Choose this operation when: a new deployment pipeline needs to be brought into existence.
