---
plane: Fabric
spotultra_id: "598"
operation_id: CustomPools_CreateWorkspaceCustomPool
capability: spark/custom-pools/create
method: POST
path: /v1/workspaces/{workspaceId}/spark/pools
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 598 — CustomPools_CreateWorkspaceCustomPool

## Use this when

- You need a new Spark pool in a workspace sized specifically for a workload, rather than using the default Starter Pool.
- You want a pool with a particular node size and family tuned for a specific type of Spark job.
- You need to set up autoscaling with specific min/max node counts for a new pool before a team starts using it.
- You want dynamic executor allocation configured with particular min/max executor limits from the moment the pool exists.
- You have admin workspace role and are provisioning dedicated Spark compute for a project or team within the workspace.
