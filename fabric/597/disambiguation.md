---
plane: Fabric
spotultra_id: "597"
operation_id: CustomPools_ListWorkspaceCustomPools
capability: spark/custom-pools/list
method: GET
path: /v1/workspaces/{workspaceId}/spark/pools
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 597 — CustomPools_ListWorkspaceCustomPools

## Commonly confused with

### Fabric 598 — CustomPools_CreateWorkspaceCustomPool

This sibling creates a new custom pool in the workspace rather than listing existing ones, and requires admin workspace role (stricter than this operation's viewer-or-higher requirement).

Choose Fabric 598 when: the goal is to add a new custom pool to the workspace.
Choose this operation when: the goal is to see the pools that already exist.

### Fabric 600 — CustomPools_GetWorkspaceCustomPool

This sibling retrieves the details of one specific pool identified by `poolId`, rather than every pool in the workspace.

Choose Fabric 600 when: only one already-known pool's details are needed.
Choose this operation when: the full set of pools in the workspace needs to be enumerated, or the caller doesn't yet know a specific pool's ID.

### Fabric 601 — CustomPools_UpdateWorkspaceCustomPool

This sibling changes one specific pool's configuration and requires admin workspace role, rather than reading the list of pools.

Choose Fabric 601 when: an existing pool's settings need to change.
Choose this operation when: only a read of the current pools is needed.

### Fabric 599 — CustomPools_DeleteWorkspaceCustomPool

This sibling removes one specific pool from the workspace and requires admin workspace role, rather than reading the list of pools.

Choose Fabric 599 when: a specific pool needs to be removed from the workspace.
Choose this operation when: only a read of the current pools is needed.
