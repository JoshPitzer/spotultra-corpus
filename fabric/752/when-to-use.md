---
plane: Fabric
spotultra_id: "752"
operation_id: SurgeProtection_GetCapacitySurgeProtection
capability: capacities/surge-protection/get
method: GET
path: /v1/capacities/{capacityId}/surgeProtection
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 752 — SurgeProtection_GetCapacitySurgeProtection

## Use this when

- I want to know whether surge protection is turned on for a capacity.
- I need the current rejection and recovery thresholds before changing them.
- I'm auditing capacity protection settings across my capacities.
- Background jobs are being rejected and I want to check whether surge protection is the cause.
