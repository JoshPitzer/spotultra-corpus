---
plane: Fabric
spotultra_id: "601"
operation_id: CustomPools_UpdateWorkspaceCustomPool
capability: spark/custom-pools/update
method: PATCH
path: /v1/workspaces/{workspaceId}/spark/pools/{poolId}
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 601 — CustomPools_UpdateWorkspaceCustomPool

## Use this when

- You need to resize an existing Spark pool by changing its node size or family without recreating it.
- You want to widen or narrow an existing pool's autoscale min/max node range as workload demand changes.
- You need to adjust an existing pool's dynamic executor allocation limits to better fit its typical jobs.
- You want to rename an existing pool to reflect a new team or purpose, while keeping everything else the same.
- You have admin workspace role and are tuning an already-provisioned pool's configuration rather than creating a new one.
