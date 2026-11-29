---
plane: Fabric
spotultra_id: "795"
operation_id: SurgeProtection_UpdateCapacitySurgeProtection
capability: capacities/surge-protection/update
method: PATCH
path: /v1/capacities/{capacityId}/surgeProtection
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 795 — SurgeProtection_UpdateCapacitySurgeProtection

## Use this when

- I want to turn on surge protection for a capacity.
- I need to raise or lower the rejection or recovery threshold.
- I want to turn surge protection off and clear its thresholds.
- I'm applying the same protection settings to several capacities.
