---
plane: Fabric
spotultra_id: "9"
operation_id: CustomPools_UpdateCapacityCustomPool_(beta)
capability: capacities/custom-pools/update
method: PATCH
path: /v1/capacities/{capacityId}/spark/pools/{poolId}?beta=true
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 9 — CustomPools_UpdateCapacityCustomPool_(beta)

## Commonly confused with

### Fabric 7 — CustomPools_DeleteCapacityCustomPool_(beta)

This id modifies an existing item's fields by id (PATCH); sibling 7 (delete) removes the pool entirely (DELETE).

Choose Fabric 7 when: the pool should stop existing altogether.
Choose this operation when: the pool should keep existing but with changed settings.

### Fabric 8 — CustomPools_GetCapacityCustomPool_(beta)

This id modifies an existing item by id (PATCH); sibling 8 (get) only reads the pool's current settings (GET) without changing anything.

Choose Fabric 8 when: the pool's settings just need to be viewed, not changed.
Choose this operation when: one or more of the pool's settings need to actually change.

### Fabric 10 — CustomPools_ListCapacityCustomPools_(beta)

This id modifies one existing item by id (PATCH); sibling 10 (list) enumerates all custom pools on a capacity (GET) and changes nothing.

Choose Fabric 10 when: all custom pools on a capacity need to be seen, for example to find the target pool's ID.
Choose this operation when: the target pool's ID is already known and its settings need to change.

### Fabric 11 — CustomPools_CreateCapacityCustomPool_(beta)

This id modifies an existing item (PATCH); sibling 11 (create) adds a brand-new pool (POST) rather than changing one that already exists.

Choose Fabric 11 when: no matching pool exists yet and a new one needs to be created.
Choose this operation when: the pool already exists and only its settings need to change.
