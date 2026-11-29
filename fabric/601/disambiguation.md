---
plane: Fabric
spotultra_id: "601"
operation_id: CustomPools_UpdateWorkspaceCustomPool
capability: spark/custom-pools/update
method: PATCH
path: /v1/workspaces/{workspaceId}/spark/pools/{poolId}
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 601 — CustomPools_UpdateWorkspaceCustomPool

## Commonly confused with

### Fabric 597 — CustomPools_ListWorkspaceCustomPools

This sibling only reads every pool in the workspace and requires just viewer-or-higher workspace role, rather than changing one pool's settings.

Choose Fabric 597 when: the goal is to see what pools exist, not change one.
Choose this operation when: an already-identified pool's settings need to change.

### Fabric 598 — CustomPools_CreateWorkspaceCustomPool

This sibling provisions a brand-new pool with every field required, rather than changing an existing pool's already-set fields with all fields optional.

Choose Fabric 598 when: no pool with the desired configuration exists yet.
Choose this operation when: an existing pool just needs some of its settings changed.

### Fabric 600 — CustomPools_GetWorkspaceCustomPool

This sibling only reads the same pool's current configuration, without changing anything.

Choose Fabric 600 when: only the pool's current settings need to be viewed.
Choose this operation when: the pool's settings need to actually change.

### Fabric 599 — CustomPools_DeleteWorkspaceCustomPool

This sibling permanently removes the pool from the workspace, rather than changing its configuration.

Choose Fabric 599 when: the pool should no longer exist at all.
Choose this operation when: the pool should keep existing, just with different settings.
