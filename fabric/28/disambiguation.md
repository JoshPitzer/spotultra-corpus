---
plane: Fabric
spotultra_id: "28"
operation_id: DeploymentPipelines_CreateDeploymentPipeline
capability: deployment-lifecycle/deployment-pipelines/create
method: POST
path: /v1/deploymentPipelines
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 28 — DeploymentPipelines_CreateDeploymentPipeline

## Commonly confused with

### Fabric 27 — DeploymentPipelines_ListDeploymentPipelines

This operation creates a brand-new deployment pipeline (POST); the sibling lists all deployment pipelines the caller can access.

Choose Fabric 27 when: the deployment pipelines that already exist need to be seen.
Choose this operation when: a new deployment pipeline needs to be brought into existence.

### Fabric 29 — DeploymentPipelines_DeleteDeploymentPipeline

This operation creates a new deployment pipeline (POST); the sibling deletes one deployment pipeline by ID (DELETE).

Choose Fabric 29 when: a specific deployment pipeline needs to be permanently removed.
Choose this operation when: a new deployment pipeline needs to be brought into existence.

### Fabric 30 — DeploymentPipelines_GetDeploymentPipeline

This operation creates a new deployment pipeline (POST); the sibling retrieves the metadata of one existing deployment pipeline by ID (GET).

Choose Fabric 30 when: an existing deployment pipeline's details need to be looked up.
Choose this operation when: a new deployment pipeline needs to be brought into existence.

### Fabric 31 — DeploymentPipelines_UpdateDeploymentPipeline

This operation creates a new deployment pipeline (POST); the sibling changes the display name and/or description of one existing deployment pipeline by ID (PATCH).

Choose Fabric 31 when: an existing deployment pipeline's name or description needs to change.
Choose this operation when: a new deployment pipeline needs to be brought into existence.

### PowerBI 45 — Pipelines_GetPipelinesAsAdmin

This operation creates a new deployment pipeline (POST); the sibling lists deployment pipelines tenant-wide as a Fabric or Power BI administrator, not just the caller's own (GET).

Choose PowerBI 45 when: every deployment pipeline across the whole tenant needs to be seen, regardless of the caller's own access.
Choose this operation when: a new deployment pipeline needs to be brought into existence.

### PowerBI 252 — Pipelines_GetPipelines

This operation creates a new deployment pipeline (POST); the sibling lists all deployment pipelines the caller can access.

Choose PowerBI 252 when: the deployment pipelines that already exist need to be seen, on the Power BI plane.
Choose this operation when: a new deployment pipeline needs to be brought into existence.

### PowerBI 253 — Pipelines_CreatePipeline

This operation is the Fabric call; the sibling is the same semantic operation (create) issued on the Power BI plane instead, against `api.powerbi.com`.

Choose PowerBI 253 when: the caller is working against the Power BI REST API surface instead of the Fabric REST API surface.
Choose this operation when: the caller is working against the Fabric REST API surface.

### PowerBI 254 — Pipelines_DeletePipeline

This operation creates a new deployment pipeline (POST); the sibling deletes one deployment pipeline by ID (DELETE).

Choose PowerBI 254 when: a specific deployment pipeline needs to be permanently removed on the Power BI plane.
Choose this operation when: a new deployment pipeline needs to be brought into existence.

### PowerBI 255 — Pipelines_GetPipeline

This operation creates a new deployment pipeline (POST); the sibling retrieves one existing deployment pipeline by ID (GET).

Choose PowerBI 255 when: an existing deployment pipeline's details need to be looked up on the Power BI plane.
Choose this operation when: a new deployment pipeline needs to be brought into existence.

### PowerBI 256 — Pipelines_UpdatePipeline

This operation creates a new deployment pipeline (POST); the sibling changes the display name and/or description of one existing deployment pipeline by ID (PATCH).

Choose PowerBI 256 when: an existing deployment pipeline's name or description needs to change on the Power BI plane.
Choose this operation when: a new deployment pipeline needs to be brought into existence.
