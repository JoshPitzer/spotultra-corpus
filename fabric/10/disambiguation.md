---
plane: Fabric
spotultra_id: "10"
operation_id: CustomPools_ListCapacityCustomPools_(beta)
capability: capacities/custom-pools/list
method: GET
path: /v1/capacities/{capacityId}/spark/pools?beta=true
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 10 — CustomPools_ListCapacityCustomPools_(beta)

## Commonly confused with

### Fabric 7 — CustomPools_DeleteCapacityCustomPool_(beta)

This id lists all items of this type (GET) and changes nothing; sibling 7 (delete) removes one specific pool by id (DELETE).

Choose Fabric 7 when: a specific pool, already identified, needs to be permanently removed.
Choose this operation when: the full set of custom pools on a capacity needs to be seen.

### Fabric 8 — CustomPools_GetCapacityCustomPool_(beta)

This id lists all items of this type (GET); sibling 8 (get) retrieves only one specific pool by its id (GET).

Choose Fabric 8 when: the pool's ID is already known and only that one pool's details are needed.
Choose this operation when: the complete set of pools on the capacity, not just one, is needed.

### Fabric 9 — CustomPools_UpdateCapacityCustomPool_(beta)

This id lists all items of this type (GET) and changes nothing; sibling 9 (update) modifies one specific pool's settings by id (PATCH).

Choose Fabric 9 when: a specific, already-identified pool's settings need to change.
Choose this operation when: the goal is simply to see what pools exist, not to change any of them.

### Fabric 11 — CustomPools_CreateCapacityCustomPool_(beta)

This id lists all items of this type (GET) and changes nothing; sibling 11 (create) adds a brand-new pool (POST).

Choose Fabric 11 when: a new custom pool needs to be added to the capacity.
Choose this operation when: the existing pools on the capacity need to be enumerated.
