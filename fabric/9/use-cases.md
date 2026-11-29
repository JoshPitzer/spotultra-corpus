---
plane: Fabric
spotultra_id: "9"
operation_id: CustomPools_UpdateCapacityCustomPool_(beta)
capability: capacities/custom-pools/update
method: PATCH
path: /v1/capacities/{capacityId}/spark/pools/{poolId}?beta=true
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 9 — CustomPools_UpdateCapacityCustomPool_(beta)

## 1. Scaling a pool up for heavier workloads

Spark jobs on a capacity have grown and now regularly hit the pool's maximum node count. Rather than deleting and recreating the pool, an admin updates its `autoScale` settings to raise the maximum node count so jobs stop queuing.

## 2. Correcting a node size chosen at setup

A pool was created with a node size that turned out to be too small for the data volumes it handles. An admin updates the pool's `nodeSize` field to a larger size, keeping the same pool ID and name so nothing referencing it has to change.

## 3. Renaming a pool for clarity

A custom pool was named ambiguously when it was first created, and now several similarly named pools exist across capacities. An admin updates the pool's `name` field to something more descriptive without touching its compute settings.
