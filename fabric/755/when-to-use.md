---
plane: Fabric
spotultra_id: "755"
operation_id: SurgeProtection_ListBlockedActors
capability: capacities/surge-protection/list-blocked-actors
method: GET
path: /v1/capacities/{capacityId}/surgeProtection/blockedActors
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 755 — SurgeProtection_ListBlockedActors

## Use this when

- I want to see which workspaces are blocked on a capacity.
- A workspace's background jobs are rejected and I want to check if it is blocked.
- I need a blocked actor's ID to update or remove the block.
- I'm checking how close the capacity is to the 1,000-item surge protection limit.
