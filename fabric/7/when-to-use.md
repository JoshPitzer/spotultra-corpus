---
plane: Fabric
spotultra_id: "7"
operation_id: CustomPools_DeleteCapacityCustomPool_(beta)
capability: capacities/custom-pools/delete
method: DELETE
path: /v1/capacities/{capacityId}/spark/pools/{poolId}?beta=true
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 7 — CustomPools_DeleteCapacityCustomPool_(beta)

## Use this when

- A capacity-level Spark custom pool is no longer needed and should be permanently removed.
- A pool was created with the wrong node size, node family, or scaling settings and the plan is to delete it and create a fresh one instead of updating it.
- A capacity is being decommissioned or reorganized and its custom Spark compute pools need to be cleaned up.
- An unused or duplicate custom pool is cluttering the capacity's pool list and needs to be taken out permanently.
- A cost-reduction pass on a capacity's Spark configuration calls for removing pools that are no longer assigned to any workload.
