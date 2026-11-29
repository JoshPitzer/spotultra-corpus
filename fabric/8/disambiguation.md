---
plane: Fabric
spotultra_id: "8"
operation_id: CustomPools_GetCapacityCustomPool_(beta)
capability: capacities/custom-pools/get
method: GET
path: /v1/capacities/{capacityId}/spark/pools/{poolId}?beta=true
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 8 — CustomPools_GetCapacityCustomPool_(beta)

## Commonly confused with

### Fabric 7 — CustomPools_DeleteCapacityCustomPool_(beta)

This id retrieves a single item by id (GET) without changing it; sibling 7 (delete) permanently removes the pool (DELETE).

Choose Fabric 7 when: the pool should stop existing.
Choose this operation when: the pool's current configuration just needs to be read.

### Fabric 9 — CustomPools_UpdateCapacityCustomPool_(beta)

This id retrieves a single item by id (GET) without changing it; sibling 9 (update) modifies the pool's fields (PATCH).

Choose Fabric 9 when: one or more of the pool's settings — name, node family, node size, autoscale, or dynamic executor allocation — need to change.
Choose this operation when: the pool's settings only need to be viewed, not changed.

### Fabric 10 — CustomPools_ListCapacityCustomPools_(beta)

This id retrieves a single item by id (GET); sibling 10 (list) enumerates every custom pool on the capacity (GET), not just one.

Choose Fabric 10 when: all custom pools on a capacity need to be seen, for example to find a pool's ID in the first place.
Choose this operation when: the target pool's ID is already known and only that one pool's details are needed.

### Fabric 11 — CustomPools_CreateCapacityCustomPool_(beta)

This id retrieves an existing item by id (GET); sibling 11 (create) adds a brand-new pool (POST).

Choose Fabric 11 when: a custom pool does not yet exist and needs to be created.
Choose this operation when: an existing pool's configuration needs to be inspected.
