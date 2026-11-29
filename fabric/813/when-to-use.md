---
plane: Fabric
spotultra_id: "813"
operation_id: SurgeProtection_CreateBlockedActor
capability: capacities/surge-protection/create-blocked-actor
method: POST
path: /v1/capacities/{capacityId}/surgeProtection/blockedActors
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 813 — SurgeProtection_CreateBlockedActor

## Use this when

- One workspace is overloading a capacity and I want to stop its background operations.
- I want to block a workspace until a specific date and time.
- I want to change the expiration of an existing block by blocking the same workspace again.
