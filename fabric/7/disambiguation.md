---
plane: Fabric
spotultra_id: "7"
operation_id: CustomPools_DeleteCapacityCustomPool_(beta)
capability: capacities/custom-pools/delete
method: DELETE
path: /v1/capacities/{capacityId}/spark/pools/{poolId}?beta=true
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 7 — CustomPools_DeleteCapacityCustomPool_(beta)

## Commonly confused with

### Fabric 8 — CustomPools_GetCapacityCustomPool_(beta)

This id deletes an item by id (DELETE); sibling 8 (get) retrieves a single item by id (GET) without changing anything.

Choose Fabric 8 when: the goal is to read the current configuration of one custom pool without changing it.
Choose this operation when: the goal is to permanently remove one custom pool.

### Fabric 9 — CustomPools_UpdateCapacityCustomPool_(beta)

This id deletes an item by id (DELETE); sibling 9 (update) modifies an existing item's fields by id (PATCH) rather than removing it.

Choose Fabric 9 when: the pool should keep existing but its name, node family, node size, autoscale, or dynamic executor allocation settings need to change.
Choose this operation when: the pool itself should stop existing.

### Fabric 10 — CustomPools_ListCapacityCustomPools_(beta)

This id deletes an item by id (DELETE); sibling 10 (list) enumerates all custom pools on a capacity (GET) without changing any of them.

Choose Fabric 10 when: the need is to see all custom pools defined on a capacity, for example to find the pool's ID before acting on it.
Choose this operation when: the specific pool to remove is already identified.

### Fabric 11 — CustomPools_CreateCapacityCustomPool_(beta)

This id deletes an item by id (DELETE); sibling 11 (create) adds a brand-new pool (POST) rather than removing an existing one.

Choose Fabric 11 when: a new capacity-level custom pool needs to be defined.
Choose this operation when: an existing pool needs to be removed.
