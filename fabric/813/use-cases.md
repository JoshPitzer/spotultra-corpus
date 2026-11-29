---
plane: Fabric
spotultra_id: "813"
operation_id: SurgeProtection_CreateBlockedActor
capability: capacities/surge-protection/create-blocked-actor
method: POST
path: /v1/capacities/{capacityId}/surgeProtection/blockedActors
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 813 — SurgeProtection_CreateBlockedActor

## 1. Stopping a runaway workspace

A workspace's jobs are consuming most of the capacity. The admin calls `fabric/813` with its `workspaceId` and `NeverExpire`, then removes the block with `fabric/734` once the team fixes the jobs.

## 2. Blocking until a fixed time

During a quarter-end close, an admin blocks a test workspace until Monday morning by calling `fabric/813` with `ExpireAfterDate`; enforcement ends at that time without further calls.

## 3. Re-blocking to change expiry

A script calls `fabric/813` again for an already blocked workspace with a new `expireAfterDateTime`; the 200 response shows the existing record was updated rather than duplicated.
