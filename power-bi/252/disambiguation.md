---
plane: PowerBI
spotultra_id: "252"
operation_id: Pipelines_GetPipelines
capability: deployment-lifecycle/deployment-pipelines/list
method: GET
path: /v1.0/myorg/pipelines
host: api.powerbi.com
is_write: false
document: disambiguation
---

# PowerBI 252 — Pipelines_GetPipelines

## Commonly confused with

### Fabric 27 — DeploymentPipelines_ListDeploymentPipelines

This operation is the Power BI call; the sibling is the same semantic operation (list) issued on the Fabric plane instead, against `api.fabric.microsoft.com`.

Choose Fabric 27 when: the caller is working against the Fabric REST API surface instead of the Power BI REST API surface.
Choose this operation when: the caller is working against the Power BI REST API surface.

### Fabric 28 — DeploymentPipelines_CreateDeploymentPipeline

This operation lists all deployment pipelines the caller can access; the sibling creates a new deployment pipeline (POST).

Choose Fabric 28 when: a new deployment pipeline needs to be brought into existence.
Choose this operation when: the deployment pipelines that already exist need to be seen.

### Fabric 29 — DeploymentPipelines_DeleteDeploymentPipeline

This operation lists all deployment pipelines the caller can access; the sibling deletes an item by ID (DELETE).

Choose Fabric 29 when: a specific deployment pipeline needs to be permanently removed.
Choose this operation when: the deployment pipelines that already exist need to be seen.

### Fabric 30 — DeploymentPipelines_GetDeploymentPipeline

This operation lists all deployment pipelines the caller can access; the sibling retrieves a single item by ID (GET).

Choose Fabric 30 when: the ID of a specific deployment pipeline is already known and its details are needed.
Choose this operation when: the deployment pipelines that already exist need to be seen.

### Fabric 31 — DeploymentPipelines_UpdateDeploymentPipeline

This operation lists all deployment pipelines the caller can access; the sibling updates an existing item by ID (PATCH).

Choose Fabric 31 when: an existing deployment pipeline's name or description needs to change.
Choose this operation when: the deployment pipelines that already exist need to be seen.

### PowerBI 45 — Pipelines_GetPipelinesAsAdmin

This operation lists only the deployment pipelines the caller can access; the sibling lists deployment pipelines tenant-wide as a Fabric or Power BI administrator, not just the caller's own (GET).

Choose PowerBI 45 when: every deployment pipeline across the whole tenant needs to be seen, regardless of the caller's own access.
Choose this operation when: only the deployment pipelines the caller personally has access to need to be seen.

### PowerBI 253 — Pipelines_CreatePipeline

This operation lists all deployment pipelines the caller can access; the sibling creates a new item (POST).

Choose PowerBI 253 when: a new deployment pipeline needs to be brought into existence.
Choose this operation when: the deployment pipelines that already exist need to be seen.

### PowerBI 254 — Pipelines_DeletePipeline

This operation lists all deployment pipelines the caller can access; the sibling deletes an item by ID (DELETE).

Choose PowerBI 254 when: a specific deployment pipeline needs to be permanently removed.
Choose this operation when: the deployment pipelines that already exist need to be seen.

### PowerBI 255 — Pipelines_GetPipeline

This operation lists all deployment pipelines the caller can access; the sibling retrieves a single item by ID (GET).

Choose PowerBI 255 when: the ID of a specific deployment pipeline is already known and its details are needed.
Choose this operation when: the deployment pipelines that already exist need to be seen.

### PowerBI 256 — Pipelines_UpdatePipeline

This operation lists all deployment pipelines the caller can access; the sibling updates an existing item by ID (PATCH).

Choose PowerBI 256 when: an existing deployment pipeline's name or description needs to change.
Choose this operation when: the deployment pipelines that already exist need to be seen.
