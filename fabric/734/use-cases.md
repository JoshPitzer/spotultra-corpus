---
plane: Fabric
spotultra_id: "734"
operation_id: SurgeProtection_DeleteBlockedActor
capability: capacities/surge-protection/delete-blocked-actor
method: DELETE
path: /v1/capacities/{capacityId}/surgeProtection/blockedActors/{blockedActorId}
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 734 — SurgeProtection_DeleteBlockedActor

## 1. Unblocking after a fix

A team fixes the jobs that overloaded the capacity. The admin finds their block with `fabric/755` and removes it with `fabric/734`.

## 2. Releasing indefinite automatic blocks

An auto-detection rule with an indefinite block duration has blocked several workspaces. The admin lists them with `fabric/755` and calls `fabric/734` for each one that has been reviewed.

## 3. Clean-up after deleting a rule

Deleting a rule with `fabric/733` leaves existing blocks in place, so the admin removes the remaining blocks with `fabric/734`.
