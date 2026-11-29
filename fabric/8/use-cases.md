---
plane: Fabric
spotultra_id: "8"
operation_id: CustomPools_GetCapacityCustomPool_(beta)
capability: capacities/custom-pools/get
method: GET
path: /v1/capacities/{capacityId}/spark/pools/{poolId}?beta=true
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 8 — CustomPools_GetCapacityCustomPool_(beta)

## 1. Confirming a pool's settings before an update

An admin plans to change a custom pool's node size but wants to see its current autoscale and dynamic executor allocation settings first, so the update only touches the field that needs to change. Getting the pool by ID shows exactly what's configured today.

## 2. Verifying a pool's type

A team lead needs to know whether a particular custom pool is a workspace-level pool or a capacity-level pool before deciding who can modify it. Fetching the pool's record surfaces its `type` field directly.

## 3. Documenting a capacity's compute configuration

Someone compiling a record of a capacity's Spark compute setup needs the exact node family, node size, and scaling ranges of a specific pool that was mentioned in a support ticket. Retrieving the pool by its ID returns the full configuration in one call.
