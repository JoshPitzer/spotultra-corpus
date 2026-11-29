---
plane: Fabric
spotultra_id: "734"
operation_id: SurgeProtection_DeleteBlockedActor
capability: capacities/surge-protection/delete-blocked-actor
method: DELETE
path: /v1/capacities/{capacityId}/surgeProtection/blockedActors/{blockedActorId}
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 734 — SurgeProtection_DeleteBlockedActor

## Use this when

- I want to unblock a workspace on a capacity now.
- A workspace was blocked indefinitely, by hand or by a rule, and needs to be released.
- I'm cleaning up blocks after an incident.
