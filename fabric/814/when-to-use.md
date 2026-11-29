---
plane: Fabric
spotultra_id: "814"
operation_id: SurgeProtection_CreateMissionCriticalActor
capability: capacities/surge-protection/create-mission-critical-actor
method: POST
path: /v1/capacities/{capacityId}/surgeProtection/missionCriticalActors
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 814 — SurgeProtection_CreateMissionCriticalActor

## Use this when

- I want a production workspace never to be rejected by surge protection.
- I'm enabling surge protection and need to exempt critical workloads first.
- I want an idempotent call that ensures a workspace is protected.
