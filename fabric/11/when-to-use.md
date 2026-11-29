---
plane: Fabric
spotultra_id: "11"
operation_id: CustomPools_CreateCapacityCustomPool_(beta)
capability: capacities/custom-pools/create
method: POST
path: /v1/capacities/{capacityId}/spark/pools?beta=true
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 11 — CustomPools_CreateCapacityCustomPool_(beta)

## Use this when

- A capacity needs a new Spark compute pool with a specific node family, node size, autoscale range, and dynamic executor allocation range.
- Workloads on a capacity need a dedicated custom pool rather than relying on the default starter pool.
- A capacity admin wants to standardize compute settings across workspaces by defining a reusable capacity-level pool.
- A new project or team on a capacity needs its own Spark pool sized for its workload before it starts running jobs.
- An existing pool configuration is being replicated onto another capacity by creating a matching pool there.
