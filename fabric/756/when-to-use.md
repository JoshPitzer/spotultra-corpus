---
plane: Fabric
spotultra_id: "756"
operation_id: SurgeProtection_GetBlockedActor
capability: capacities/surge-protection/get-blocked-actor
method: GET
path: /v1/capacities/{capacityId}/surgeProtection/blockedActors/{blockedActorId}
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 756 — SurgeProtection_GetBlockedActor

## Use this when

- I have a blocked actor ID and want to see when its block expires.
- I want to confirm an update to a block's expiration took effect.
- I need to know which workspace a blocked actor ID refers to.
