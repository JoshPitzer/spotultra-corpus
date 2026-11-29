---
plane: Fabric
spotultra_id: "8"
operation_id: CustomPools_GetCapacityCustomPool_(beta)
capability: capacities/custom-pools/get
method: GET
path: /v1/capacities/{capacityId}/spark/pools/{poolId}?beta=true
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 8 — CustomPools_GetCapacityCustomPool_(beta)

## Use this when

- The current node size, node family, autoscale, or dynamic executor allocation settings of one known custom Spark pool need to be checked.
- A specific custom pool's configuration needs to be confirmed before deciding whether to update or delete it.
- Someone wants to verify whether a particular pool is a workspace-level or capacity-level pool.
- A pool's minimum and maximum node counts, or minimum and maximum executors, need to be looked up before capacity planning.
- The details of a single Spark custom pool, already identified by its ID, need to be pulled for review or documentation.
