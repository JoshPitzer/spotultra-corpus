---
plane: Fabric
spotultra_id: "11"
operation_id: CustomPools_CreateCapacityCustomPool_(beta)
capability: capacities/custom-pools/create
method: POST
path: /v1/capacities/{capacityId}/spark/pools?beta=true
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 11 — CustomPools_CreateCapacityCustomPool_(beta)

## Commonly confused with

### Fabric 7 — CustomPools_DeleteCapacityCustomPool_(beta)

This id creates a new item (POST); sibling 7 (delete) removes an existing pool by id (DELETE).

Choose Fabric 7 when: an existing pool needs to be removed.
Choose this operation when: a pool that doesn't exist yet needs to be added.

### Fabric 8 — CustomPools_GetCapacityCustomPool_(beta)

This id creates a new item (POST); sibling 8 (get) reads an existing pool's settings by id (GET) without creating anything.

Choose Fabric 8 when: an existing pool's configuration needs to be inspected.
Choose this operation when: no matching pool exists and a new one needs to be defined.

### Fabric 9 — CustomPools_UpdateCapacityCustomPool_(beta)

This id creates a new item (POST); sibling 9 (update) changes an already-existing pool's fields by id (PATCH) rather than adding a new one.

Choose Fabric 9 when: the pool already exists and only its settings need to change.
Choose this operation when: the pool does not exist yet and needs to be created from scratch.

### Fabric 10 — CustomPools_ListCapacityCustomPools_(beta)

This id creates a new item (POST); sibling 10 (list) enumerates all existing pools on a capacity (GET) and creates nothing.

Choose Fabric 10 when: the goal is to see what pools already exist on a capacity.
Choose this operation when: a brand-new pool needs to be added to the capacity.
