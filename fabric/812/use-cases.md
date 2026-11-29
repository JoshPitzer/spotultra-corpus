---
plane: Fabric
spotultra_id: "812"
operation_id: SurgeProtection_CreateActorAutoDetectionRule
capability: capacities/surge-protection/create-actor-auto-detection-rule
method: POST
path: /v1/capacities/{capacityId}/surgeProtection/actorAutoDetectionRules
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 812 — SurgeProtection_CreateActorAutoDetectionRule

## 1. Automatically containing noisy workspaces

One workspace keeps consuming most of a shared capacity. The capacity admin calls `fabric/812` with `AllWorkspaces`, a 40 percent threshold and a 4-hour `Hours` block, then watches `fabric/755` to see which workspaces get blocked.

## 2. Combining thresholds and rules

An admin enables capacity-wide surge protection with `fabric/795` and adds a per-workspace rule with `fabric/812`, so both overall load and single heavy workspaces are handled.

## 3. Avoiding a conflict

A script checks `fabric/753` first; if no rule exists it calls `fabric/812`, otherwise it updates the existing rule with `fabric/796`.
