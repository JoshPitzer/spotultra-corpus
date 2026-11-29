---
plane: Fabric
spotultra_id: "756"
operation_id: SurgeProtection_GetBlockedActor
capability: capacities/surge-protection/get-blocked-actor
method: GET
path: /v1/capacities/{capacityId}/surgeProtection/blockedActors/{blockedActorId}
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 756 — SurgeProtection_GetBlockedActor

## 1. Confirming an expiration change

After extending a block with `fabric/797`, the admin calls `fabric/756` to confirm the new `expireAfterDateTime`.

## 2. Answering a workspace owner

A workspace owner asks when their block ends. The admin finds the block in `fabric/755` and reads it with `fabric/756` to give the exact expiry time.

## 3. Checking before unblocking

Before removing a block with `fabric/734`, the admin reads it with `fabric/756` to make sure it is the right workspace.
