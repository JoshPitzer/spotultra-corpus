---
plane: Fabric
spotultra_id: "752"
operation_id: SurgeProtection_GetCapacitySurgeProtection
capability: capacities/surge-protection/get
method: GET
path: /v1/capacities/{capacityId}/surgeProtection
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 752 — SurgeProtection_GetCapacitySurgeProtection

## 1. Explaining rejected background jobs

Scheduled refreshes on a capacity start failing during busy days. The capacity admin calls `fabric/752` and sees surge protection `Enabled` with a low `rejectionThreshold`, which explains the rejections, then raises it with `fabric/795`.

## 2. Auditing all capacities

An administrator lists capacities with `fabric/1` and calls `fabric/752` for each one they administer, recording which have surge protection enabled and with what thresholds.

## 3. Reviewing protection together with overage

Before a peak season, a capacity admin reads surge protection with `fabric/752` and the overage configuration with `fabric/750` to decide how the capacity should behave under load.
