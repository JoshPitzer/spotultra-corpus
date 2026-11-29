---
plane: Fabric
spotultra_id: "11"
operation_id: CustomPools_CreateCapacityCustomPool_(beta)
capability: capacities/custom-pools/create
method: POST
path: /v1/capacities/{capacityId}/spark/pools?beta=true
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 11 — CustomPools_CreateCapacityCustomPool_(beta)

## 1. Standing up a dedicated pool for a new workload

A data engineering team is onboarding a new Spark workload that needs more memory-optimized nodes than the default starter pool provides. An admin creates a capacity-level custom pool with the right node family, node size, and autoscale range so the workload has dedicated compute.

## 2. Replicating a working configuration onto another capacity

An admin has a custom pool on one capacity that performs well and wants the same setup on a second capacity supporting a similar team. Creating a new pool on the second capacity with matching `nodeFamily`, `nodeSize`, `autoScale`, and `dynamicExecutorAllocation` values reproduces the configuration.

## 3. Setting up tiered compute pools for different teams

A capacity admin wants to offer a small pool for light exploratory work and a large pool for production jobs, rather than a single one-size-fits-all pool. Creating separate custom pools with distinct node sizes and scaling ranges gives each team the compute tier suited to its workload.
