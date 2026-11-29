---
plane: Fabric
spotultra_id: "600"
operation_id: CustomPools_GetWorkspaceCustomPool
capability: spark/custom-pools/get
method: GET
path: /v1/workspaces/{workspaceId}/spark/pools/{poolId}
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 600 — CustomPools_GetWorkspaceCustomPool

## Commonly confused with

### Fabric 597 — CustomPools_ListWorkspaceCustomPools

This sibling returns every pool in the workspace rather than one pool identified by `poolId`.

Choose Fabric 597 when: the caller doesn't yet know a specific pool's ID, or needs the full set of pools in the workspace.
Choose this operation when: a specific pool's ID is already known and only its details are needed.

### Fabric 598 — CustomPools_CreateWorkspaceCustomPool

This sibling creates a brand-new pool and requires admin workspace role, rather than reading an existing one.

Choose Fabric 598 when: no pool with the desired configuration exists yet.
Choose this operation when: the pool already exists and its current configuration needs to be read.

### Fabric 601 — CustomPools_UpdateWorkspaceCustomPool

This sibling changes the same pool's configuration via PATCH and requires admin workspace role (stricter than this operation's viewer-or-higher requirement), rather than only reading it.

Choose Fabric 601 when: the pool's settings need to change.
Choose this operation when: only the pool's current settings need to be read, with no change intended.

### Fabric 599 — CustomPools_DeleteWorkspaceCustomPool

This sibling permanently removes the same pool and requires admin workspace role, rather than reading it.

Choose Fabric 599 when: the pool needs to be removed from the workspace.
Choose this operation when: the pool should remain, and only its current details need to be read.
