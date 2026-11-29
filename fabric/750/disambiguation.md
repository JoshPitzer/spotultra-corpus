---
plane: Fabric
spotultra_id: "750"
operation_id: Capacities_GetOverageConfiguration
capability: capacities/overage-configuration/get
method: GET
path: /v1/capacities/{capacityId}/overageConfiguration
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 750 — Capacities_GetOverageConfiguration

## Commonly confused with

### Fabric 794 — Capacities_UpdateOverageConfiguration

`fabric/794` changes the overage configuration; this operation only reads it.

Choose Fabric 794 when: you want to enable, disable or change the threshold.

### Fabric 752 — SurgeProtection_GetCapacitySurgeProtection

`fabric/752` returns surge protection settings; this operation returns overage settings.

Choose Fabric 752 when: you are asking about rejection of background operations.

### Fabric 3 — Capacities_GetCapacity

`fabric/3` returns general capacity details; this operation returns only the overage configuration.

Choose Fabric 3 when: you need the capacity's name, SKU or state.
