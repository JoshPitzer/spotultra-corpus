---
plane: Fabric
spotultra_id: "598"
operation_id: CustomPools_CreateWorkspaceCustomPool
capability: spark/custom-pools/create
method: POST
path: /v1/workspaces/{workspaceId}/spark/pools
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 598 — CustomPools_CreateWorkspaceCustomPool

## Commonly confused with

### Fabric 597 — CustomPools_ListWorkspaceCustomPools

This sibling only reads the pools that already exist in the workspace and requires just viewer-or-higher workspace role, rather than creating a new one and requiring admin role.

Choose Fabric 597 when: the goal is to see existing pools, not add a new one.
Choose this operation when: the goal is to provision a brand-new custom pool.

### Fabric 600 — CustomPools_GetWorkspaceCustomPool

This sibling retrieves the details of one already-existing pool identified by `poolId`, rather than creating a new pool.

Choose Fabric 600 when: the pool already exists and only its current details are needed.
Choose this operation when: the pool does not yet exist and needs to be created.

### Fabric 601 — CustomPools_UpdateWorkspaceCustomPool

This sibling changes the configuration of an already-existing pool identified by `poolId`, using PATCH with fields all optional, rather than creating a brand-new pool with all fields required.

Choose Fabric 601 when: an existing pool's settings (name, node size, autoscale, executor allocation) need to change.
Choose this operation when: no pool with the desired configuration exists yet and a new one must be provisioned.

### Fabric 599 — CustomPools_DeleteWorkspaceCustomPool

This sibling removes an already-existing pool identified by `poolId`, the opposite action of provisioning a new one.

Choose Fabric 599 when: an existing pool needs to be permanently removed from the workspace.
Choose this operation when: a new pool needs to be added to the workspace.
