---
plane: Fabric
spotultra_id: "597"
operation_id: CustomPools_ListWorkspaceCustomPools
capability: spark/custom-pools/list
method: GET
path: /v1/workspaces/{workspaceId}/spark/pools
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 597 — CustomPools_ListWorkspaceCustomPools

## 1. Auditing Spark compute configuration across a workspace

A platform administrator wants a full picture of what Spark pools exist in a workspace before deciding whether to consolidate or resize them. Calling this operation returns every pool's node size and autoscale range in one call.

## 2. Finding a pool's ID before updating it

A developer knows a pool by name but needs its `poolId` to call an update or delete operation. Listing the workspace's pools surfaces the ID alongside the name.

## 3. Checking whether a workspace already has a suitable pool

Before creating a new custom pool, a data engineer wants to confirm an existing pool with the right node family and size doesn't already exist in the workspace. Listing the pools shows the current configuration to compare against.
