---
plane: Fabric
spotultra_id: "601"
operation_id: CustomPools_UpdateWorkspaceCustomPool
capability: spark/custom-pools/update
method: PATCH
path: /v1/workspaces/{workspaceId}/spark/pools/{poolId}
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 601 — CustomPools_UpdateWorkspaceCustomPool

## 1. Scaling up a pool to handle growing workload demand

A team's Spark jobs are hitting the current maximum node count during peak hours. A workspace admin updates the pool's `autoScale` settings to raise the maximum node count without recreating the pool.

## 2. Right-sizing a pool after observing usage patterns

After reviewing job performance, an engineer decides a pool's node size is larger than necessary. They update the pool's `nodeSize` to a smaller size to reduce cost while keeping the same pool identity and history.

## 3. Renaming a pool after a team reorganization

A custom pool named after a team that no longer exists needs a new name reflecting its current owner. An admin updates just the `name` field, leaving the pool's node and scaling configuration untouched.
