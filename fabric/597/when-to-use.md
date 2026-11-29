---
plane: Fabric
spotultra_id: "597"
operation_id: CustomPools_ListWorkspaceCustomPools
capability: spark/custom-pools/list
method: GET
path: /v1/workspaces/{workspaceId}/spark/pools
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 597 — CustomPools_ListWorkspaceCustomPools

## Use this when

- You want to see every Spark custom pool that exists in a workspace, including the built-in Starter Pool.
- You need to check node sizes and autoscale ranges across all pools in a workspace before deciding whether to create a new one.
- You're auditing a workspace's Spark compute footprint and need a full inventory of its pools.
- You need each pool's ID so you can look up or update a specific one afterward.
- You're building a tool that needs to enumerate all custom pools in a workspace, handling pagination if the workspace has many.
