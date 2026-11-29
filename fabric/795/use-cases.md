---
plane: Fabric
spotultra_id: "795"
operation_id: SurgeProtection_UpdateCapacitySurgeProtection
capability: capacities/surge-protection/update
method: PATCH
path: /v1/capacities/{capacityId}/surgeProtection
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 795 — SurgeProtection_UpdateCapacitySurgeProtection

## 1. Enabling protection for the first time

A capacity has been hitting deep throttling. The capacity admin calls `fabric/795` with `state` `Enabled`, a `rejectionThreshold` and a lower `recoveryThreshold` in one request, then confirms the result with `fabric/752`.

## 2. Relaxing an overly strict threshold

Background jobs are rejected too often. The admin checks the current values with `fabric/752` and sends only a higher `rejectionThreshold` with `fabric/795`, leaving the other settings unchanged.

## 3. Turning protection off

During a planned migration the team wants no background rejections. The admin sets `state` to `Disabled` with `fabric/795`, knowing the stored thresholds are cleared and must be sent again when re-enabling.
