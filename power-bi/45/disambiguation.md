---
plane: PowerBI
spotultra_id: "45"
operation_id: Pipelines_GetPipelinesAsAdmin
capability: deployment-lifecycle/deployment-pipelines/list-as-admin
method: GET
path: /v1.0/myorg/admin/pipelines
host: api.powerbi.com
is_write: false
document: disambiguation
---

# PowerBI 45 — Pipelines_GetPipelinesAsAdmin

## Commonly confused with

### Fabric 27 — DeploymentPipelines_ListDeploymentPipelines

This operation lists deployment pipelines tenant-wide as a Fabric or Power BI administrator, not just the caller's own; the sibling lists only the deployment pipelines the caller can access on the Fabric plane.

Choose Fabric 27 when: only the deployment pipelines the caller personally has access to need to be seen.
Choose this operation when: every deployment pipeline across the whole tenant needs to be seen, regardless of the caller's own access.

### Fabric 28 — DeploymentPipelines_CreateDeploymentPipeline

This operation lists deployment pipelines tenant-wide as a Fabric or Power BI administrator, not just the caller's own; the sibling creates a new deployment pipeline (POST).

Choose Fabric 28 when: a new deployment pipeline needs to be brought into existence.
Choose this operation when: every deployment pipeline across the whole tenant needs to be seen, regardless of the caller's own access.

### Fabric 29 — DeploymentPipelines_DeleteDeploymentPipeline

This operation lists deployment pipelines tenant-wide as a Fabric or Power BI administrator, not just the caller's own; the sibling deletes an item by ID (DELETE).

Choose Fabric 29 when: a specific deployment pipeline needs to be permanently removed.
Choose this operation when: every deployment pipeline across the whole tenant needs to be seen, regardless of the caller's own access.

### Fabric 30 — DeploymentPipelines_GetDeploymentPipeline

This operation lists deployment pipelines tenant-wide as a Fabric or Power BI administrator, not just the caller's own; the sibling retrieves a single item by ID (GET).

Choose Fabric 30 when: the ID of a specific deployment pipeline is already known and its details are needed.
Choose this operation when: every deployment pipeline across the whole tenant needs to be seen, regardless of the caller's own access.

### Fabric 31 — DeploymentPipelines_UpdateDeploymentPipeline

This operation lists deployment pipelines tenant-wide as a Fabric or Power BI administrator, not just the caller's own; the sibling updates an existing item by ID (PATCH).

Choose Fabric 31 when: an existing deployment pipeline's name or description needs to change.
Choose this operation when: every deployment pipeline across the whole tenant needs to be seen, regardless of the caller's own access.

### PowerBI 252 — Pipelines_GetPipelines

This operation lists deployment pipelines tenant-wide as a Fabric or Power BI administrator, not just the caller's own; the sibling lists only the deployment pipelines the caller can access.

Choose PowerBI 252 when: only the deployment pipelines the caller personally has access to need to be seen.
Choose this operation when: every deployment pipeline across the whole tenant needs to be seen, regardless of the caller's own access.

### PowerBI 253 — Pipelines_CreatePipeline

This operation lists deployment pipelines tenant-wide as a Fabric or Power BI administrator, not just the caller's own; the sibling creates a new item (POST).

Choose PowerBI 253 when: a new deployment pipeline needs to be brought into existence.
Choose this operation when: every deployment pipeline across the whole tenant needs to be seen, regardless of the caller's own access.

### PowerBI 254 — Pipelines_DeletePipeline

This operation lists deployment pipelines tenant-wide as a Fabric or Power BI administrator, not just the caller's own; the sibling deletes an item by ID (DELETE).

Choose PowerBI 254 when: a specific deployment pipeline needs to be permanently removed.
Choose this operation when: every deployment pipeline across the whole tenant needs to be seen, regardless of the caller's own access.

### PowerBI 255 — Pipelines_GetPipeline

This operation lists deployment pipelines tenant-wide as a Fabric or Power BI administrator, not just the caller's own; the sibling retrieves a single item by ID (GET).

Choose PowerBI 255 when: the ID of a specific deployment pipeline is already known and its details are needed.
Choose this operation when: every deployment pipeline across the whole tenant needs to be seen, regardless of the caller's own access.

### PowerBI 256 — Pipelines_UpdatePipeline

This operation lists deployment pipelines tenant-wide as a Fabric or Power BI administrator, not just the caller's own; the sibling updates an existing item by ID (PATCH).

Choose PowerBI 256 when: an existing deployment pipeline's name or description needs to change.
Choose this operation when: every deployment pipeline across the whole tenant needs to be seen, regardless of the caller's own access.
