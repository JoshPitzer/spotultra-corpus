---
plane: Fabric
spotultra_id: "812"
operation_id: SurgeProtection_CreateActorAutoDetectionRule
capability: capacities/surge-protection/create-actor-auto-detection-rule
method: POST
path: /v1/capacities/{capacityId}/surgeProtection/actorAutoDetectionRules
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 812 — SurgeProtection_CreateActorAutoDetectionRule

## Use this when

- I want workspaces that consume too much of a capacity to be blocked automatically.
- I want automatic blocks to expire after a set number of hours.
- I'm setting up surge protection on a new capacity and want per-workspace limits.
