---
plane: Fabric
spotultra_id: "797"
operation_id: SurgeProtection_UpdateBlockedActor
capability: capacities/surge-protection/update-blocked-actor
method: PATCH
path: /v1/capacities/{capacityId}/surgeProtection/blockedActors/{blockedActorId}
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 797 — SurgeProtection_UpdateBlockedActor

## Use this when

- I want to extend or shorten a workspace block.
- I want to make a temporary block permanent, or give a permanent block an end time.
- I have the blocked actor ID and only need to change its expiration.
