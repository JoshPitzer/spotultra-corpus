---
plane: Fabric
spotultra_id: "600"
operation_id: CustomPools_GetWorkspaceCustomPool
capability: spark/custom-pools/get
method: GET
path: /v1/workspaces/{workspaceId}/spark/pools/{poolId}
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 600 — CustomPools_GetWorkspaceCustomPool

## 1. Confirming a pool's settings right after creation

An engineer just created a custom pool and wants to verify the autoscale and executor allocation values were applied exactly as requested. Calling this operation with the new pool's ID returns its current configuration for comparison.

## 2. Diagnosing a slow Spark job tied to a specific pool

A data engineer troubleshooting a slow-running job wants to check whether the pool it ran on has autoscaling enabled and what its maximum node count is. Looking up that one pool by ID gives the exact settings without pulling every pool in the workspace.

## 3. Verifying a pool's node size before assigning new work to it

Before pointing a new notebook at an existing pool, a developer wants to confirm its node size and family are appropriate for the workload. Retrieving that specific pool's details answers the question directly.
