---
plane: Fabric
spotultra_id: "752"
operation_id: SurgeProtection_GetCapacitySurgeProtection
capability: capacities/surge-protection/get
method: GET
path: /v1/capacities/{capacityId}/surgeProtection
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 752 — SurgeProtection_GetCapacitySurgeProtection

## Commonly confused with

### Fabric 795 — SurgeProtection_UpdateCapacitySurgeProtection

`fabric/795` changes the surge protection state and thresholds; this operation only reads them.

Choose Fabric 795 when: you want to enable, disable or retune surge protection.

### Fabric 753 — SurgeProtection_ListActorAutoDetectionRules

`fabric/753` lists actor auto-detection rules that block individual workspaces; this operation returns the capacity-wide rejection and recovery thresholds.

Choose Fabric 753 when: you want the per-actor detection rules, not the capacity thresholds.

### Fabric 750 — Capacities_GetOverageConfiguration

`fabric/750` returns the capacity's overage configuration; this operation returns its surge protection configuration.

Choose Fabric 750 when: you are asking about overage, not rejection of background operations.

### Fabric 3 — Capacities_GetCapacity

`fabric/3` returns general capacity details such as name, SKU and state; this operation returns surge protection settings only.

Choose Fabric 3 when: you need the capacity's basic properties.
