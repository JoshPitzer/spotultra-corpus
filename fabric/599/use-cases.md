---
plane: Fabric
spotultra_id: "599"
operation_id: CustomPools_DeleteWorkspaceCustomPool
capability: spark/custom-pools/delete
method: DELETE
path: /v1/workspaces/{workspaceId}/spark/pools/{poolId}
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 599 — CustomPools_DeleteWorkspaceCustomPool

## 1. Removing a pool left over from a finished project

A project that had its own dedicated Spark pool has wrapped up, and the pool is no longer needed. A workspace admin deletes it by its pool ID to stop it from cluttering the workspace's pool list.

## 2. Retiring a misconfigured pool instead of fixing it

A pool was created with the wrong node family and is not worth reconfiguring because nothing depends on it yet. An admin deletes the pool outright and plans to create a correctly configured one in its place.

## 3. Consolidating multiple small pools into one larger pool

A team accumulated several small, underused pools over time and wants to standardize on a single larger pool instead. An admin deletes the redundant pools one at a time by ID after confirming nothing still depends on them.
