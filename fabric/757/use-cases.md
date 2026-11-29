---
plane: Fabric
spotultra_id: "757"
operation_id: SurgeProtection_ListMissionCriticalActors
capability: capacities/surge-protection/list-mission-critical-actors
method: GET
path: /v1/capacities/{capacityId}/surgeProtection/missionCriticalActors
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 757 — SurgeProtection_ListMissionCriticalActors

## 1. Reviewing protected workspaces

Before turning on surge protection with `fabric/795`, the admin lists mission critical actors with `fabric/757` to make sure production workspaces are shielded.

## 2. Removing outdated protection

A project has ended. The admin finds its workspace in `fabric/757` and removes the protection with `fabric/735`.

## 3. Comparing protection and blocks

An administrator lists `fabric/757` and `fabric/755` side by side to report which workspaces are protected and which are blocked on each capacity.
