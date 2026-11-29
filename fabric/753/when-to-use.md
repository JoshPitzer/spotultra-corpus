---
plane: Fabric
spotultra_id: "753"
operation_id: SurgeProtection_ListActorAutoDetectionRules
capability: capacities/surge-protection/list-actor-auto-detection-rules
method: GET
path: /v1/capacities/{capacityId}/surgeProtection/actorAutoDetectionRules
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 753 — SurgeProtection_ListActorAutoDetectionRules

## Use this when

- I want to see which auto-detection rules exist on a capacity.
- I need a rule's ID to read, update or delete it.
- I want to check the consumption threshold and block duration used for automatic blocking.
- I'm checking whether a rule already exists before creating one.
