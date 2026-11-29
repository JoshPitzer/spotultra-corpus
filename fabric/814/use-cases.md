---
plane: Fabric
spotultra_id: "814"
operation_id: SurgeProtection_CreateMissionCriticalActor
capability: capacities/surge-protection/create-mission-critical-actor
method: POST
path: /v1/capacities/{capacityId}/surgeProtection/missionCriticalActors
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 814 — SurgeProtection_CreateMissionCriticalActor

## 1. Protecting production before enabling surge protection

Before enabling surge protection with `fabric/795`, the admin calls `fabric/814` for each production workspace so their operations keep running when the capacity is under pressure.

## 2. Idempotent configuration script

A configuration script calls `fabric/814` for a fixed list of workspaces on every run; a 200 response means the workspace was already protected and nothing changed.

## 3. Protecting a workspace instead of blocking it

A workspace was blocked by mistake. The admin removes the block with `fabric/734` and marks it as mission critical with `fabric/814`.
