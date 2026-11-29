---
plane: Fabric
spotultra_id: "797"
operation_id: SurgeProtection_UpdateBlockedActor
capability: capacities/surge-protection/update-blocked-actor
method: PATCH
path: /v1/capacities/{capacityId}/surgeProtection/blockedActors/{blockedActorId}
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 797 — SurgeProtection_UpdateBlockedActor

## 1. Extending a block

A blocked workspace's owner needs more time to fix their jobs. The admin finds the block with `fabric/755` and sets a later `expireAfterDateTime` with `fabric/797`.

## 2. Giving a permanent block an end date

A block was created with `NeverExpire`. The admin changes it to `ExpireAfterDate` with `fabric/797` so it ends automatically, and confirms it with `fabric/756`.

## 3. Making a block permanent

A workspace keeps causing trouble. The admin switches its block to `NeverExpire` with `fabric/797`, so it stays until removed with `fabric/734`.
