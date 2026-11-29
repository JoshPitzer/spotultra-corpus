---
plane: Fabric
spotultra_id: "9"
operation_id: CustomPools_UpdateCapacityCustomPool_(beta)
capability: capacities/custom-pools/update
method: PATCH
path: /v1/capacities/{capacityId}/spark/pools/{poolId}?beta=true
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 9 — CustomPools_UpdateCapacityCustomPool_(beta)

## Use this when

- A custom Spark pool's node size or node family needs to change to better fit workload demands.
- A pool's autoscale minimum or maximum node count needs adjusting without recreating the pool.
- A pool's dynamic executor allocation range needs to be widened or narrowed.
- A custom pool needs to be renamed while keeping the same underlying compute configuration.
- Several settings on one existing custom pool — name, node size, node family, autoscale, and dynamic executor allocation — need to be changed together in a single update.
