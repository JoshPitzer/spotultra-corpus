---
plane: Fabric
spotultra_id: "794"
operation_id: Capacities_UpdateOverageConfiguration
capability: capacities/overage-configuration/update
method: PATCH
path: /v1/capacities/{capacityId}/overageConfiguration
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 794 — Capacities_UpdateOverageConfiguration

## Commonly confused with

### Fabric 750 — Capacities_GetOverageConfiguration

`fabric/750` reads the overage configuration; this operation changes it.

Choose Fabric 750 when: you only want to see the current settings.

### Fabric 795 — SurgeProtection_UpdateCapacitySurgeProtection

`fabric/795` changes surge protection settings; this operation changes overage settings.

Choose Fabric 795 when: you want to configure rejection of background operations.

### Fabric 3 — Capacities_GetCapacity

`fabric/3` reads a capacity's general details such as name, SKU and state and changes nothing; this operation changes only the overage configuration.

Choose Fabric 3 when: you need to look up the capacity itself rather than change its overage.
