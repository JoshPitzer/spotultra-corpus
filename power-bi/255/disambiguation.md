---
plane: PowerBI
spotultra_id: "255"
operation_id: Pipelines_GetPipeline
capability: deployment-lifecycle/deployment-pipelines/get
method: GET
path: /v1.0/myorg/pipelines/{pipelineId}
host: api.powerbi.com
is_write: false
document: disambiguation
---

# PowerBI 255 — Pipelines_GetPipeline

## Commonly confused with

### Fabric 27 — DeploymentPipelines_ListDeploymentPipelines

This operation retrieves a single item by ID (GET); the sibling lists all deployment pipelines the caller can access.

Choose Fabric 27 when: the full set of accessible deployment pipelines needs to be seen, not just one.
Choose this operation when: the ID of a specific deployment pipeline is already known and its details are needed.

### Fabric 28 — DeploymentPipelines_CreateDeploymentPipeline

This operation retrieves a single item by ID (GET); the sibling creates a new item (POST).

Choose Fabric 28 when: a new deployment pipeline needs to be brought into existence.
Choose this operation when: an existing deployment pipeline's details need to be looked up.

### Fabric 29 — DeploymentPipelines_DeleteDeploymentPipeline

This operation retrieves a single item by ID (GET); the sibling deletes an item by ID (DELETE).

Choose Fabric 29 when: a specific deployment pipeline needs to be permanently removed.
Choose this operation when: an existing deployment pipeline's details need to be looked up without removing it.

### Fabric 30 — DeploymentPipelines_GetDeploymentPipeline

This operation is the Power BI call; the sibling is the same semantic operation (get) issued on the Fabric plane instead, against `api.fabric.microsoft.com`.

Choose Fabric 30 when: the caller is working against the Fabric REST API surface instead of the Power BI REST API surface.
Choose this operation when: the caller is working against the Power BI REST API surface.

### Fabric 31 — DeploymentPipelines_UpdateDeploymentPipeline

This operation retrieves a single item by ID (GET); the sibling updates an existing item by ID (PATCH).

Choose Fabric 31 when: an existing deployment pipeline's name or description needs to change.
Choose this operation when: an existing deployment pipeline's details need to be looked up, not changed.

### PowerBI 45 — Pipelines_GetPipelinesAsAdmin

This operation retrieves a single item by ID (GET); the sibling lists deployment pipelines tenant-wide as a Fabric or Power BI administrator, not just the caller's own (GET).

Choose PowerBI 45 when: every deployment pipeline across the whole tenant needs to be seen, regardless of the caller's own access.
Choose this operation when: the ID of a specific deployment pipeline is already known and its details are needed.

### PowerBI 252 — Pipelines_GetPipelines

This operation retrieves a single item by ID (GET); the sibling lists all deployment pipelines the caller can access.

Choose PowerBI 252 when: the full set of accessible deployment pipelines needs to be seen, not just one.
Choose this operation when: the ID of a specific deployment pipeline is already known and its details are needed.

### PowerBI 253 — Pipelines_CreatePipeline

This operation retrieves a single item by ID (GET); the sibling creates a new item (POST).

Choose PowerBI 253 when: a new deployment pipeline needs to be brought into existence.
Choose this operation when: an existing deployment pipeline's details need to be looked up.

### PowerBI 254 — Pipelines_DeletePipeline

This operation retrieves a single item by ID (GET); the sibling deletes an item by ID (DELETE).

Choose PowerBI 254 when: a specific deployment pipeline needs to be permanently removed.
Choose this operation when: an existing deployment pipeline's details need to be looked up without removing it.

### PowerBI 256 — Pipelines_UpdatePipeline

This operation retrieves a single item by ID (GET); the sibling updates an existing item by ID (PATCH).

Choose PowerBI 256 when: an existing deployment pipeline's name or description needs to change.
Choose this operation when: an existing deployment pipeline's details need to be looked up, not changed.
