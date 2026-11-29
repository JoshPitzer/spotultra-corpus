---
plane: Fabric
spotultra_id: "755"
operation_id: SurgeProtection_ListBlockedActors
capability: capacities/surge-protection/list-blocked-actors
method: GET
path: /v1/capacities/{capacityId}/surgeProtection/blockedActors
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 755 — SurgeProtection_ListBlockedActors

## 1. Checking whether a workspace is blocked

A team reports that their scheduled jobs are rejected. The capacity admin calls `fabric/755` and finds an entry for the team's workspace with `NeverExpire`, then removes it with `fabric/734`.

## 2. Reviewing automatic blocks

After creating an auto-detection rule with `fabric/812`, the admin pages through `fabric/755` each morning to see which workspaces were blocked and when the blocks expire.

## 3. Extending a block

A workspace's block is about to expire but the issue isn't fixed. The admin finds the block's `id` with `fabric/755` and moves `expireAfterDateTime` later with `fabric/797`.
