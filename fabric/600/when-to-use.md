---
plane: Fabric
spotultra_id: "600"
operation_id: CustomPools_GetWorkspaceCustomPool
capability: spark/custom-pools/get
method: GET
path: /v1/workspaces/{workspaceId}/spark/pools/{poolId}
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 600 — CustomPools_GetWorkspaceCustomPool

## Use this when

- You already know a specific pool's ID and need to see its current node size and family.
- You want to confirm a pool's autoscale min/max node counts before assigning a workload to it.
- You need to check a pool's dynamic executor allocation settings before diagnosing a Spark performance issue.
- You're verifying a pool's configuration matches what was requested, right after it was created or updated.
- You need one pool's details without pulling the full list of every pool in the workspace.
