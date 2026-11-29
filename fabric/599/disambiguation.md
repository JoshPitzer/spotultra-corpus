---
plane: Fabric
spotultra_id: "599"
operation_id: CustomPools_DeleteWorkspaceCustomPool
capability: spark/custom-pools/delete
method: DELETE
path: /v1/workspaces/{workspaceId}/spark/pools/{poolId}
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 599 — CustomPools_DeleteWorkspaceCustomPool

## Commonly confused with

### Fabric 597 — CustomPools_ListWorkspaceCustomPools

This sibling only reads every pool in the workspace and requires just viewer-or-higher workspace role, rather than permanently removing one pool.

Choose Fabric 597 when: the goal is to see what pools exist, not remove one.
Choose this operation when: a specific, already-identified pool needs to be permanently removed.

### Fabric 598 — CustomPools_CreateWorkspaceCustomPool

This sibling provisions a brand-new pool, the opposite action of permanently removing an existing one.

Choose Fabric 598 when: a new pool needs to be added to the workspace.
Choose this operation when: an existing pool needs to be removed.

### Fabric 600 — CustomPools_GetWorkspaceCustomPool

This sibling only reads the same pool's current configuration, without removing it.

Choose Fabric 600 when: the pool should remain, and only its current details need to be read.
Choose this operation when: the pool should no longer exist at all.

### Fabric 601 — CustomPools_UpdateWorkspaceCustomPool

This sibling changes the pool's configuration in place (name, node size, autoscale, executor allocation) while it keeps existing, rather than removing it entirely.

Choose Fabric 601 when: the pool should keep existing, just with different settings.
Choose this operation when: the pool should be removed entirely rather than reconfigured.
