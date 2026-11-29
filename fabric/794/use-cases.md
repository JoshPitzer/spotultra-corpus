---
plane: Fabric
spotultra_id: "794"
operation_id: Capacities_UpdateOverageConfiguration
capability: capacities/overage-configuration/update
method: PATCH
path: /v1/capacities/{capacityId}/overageConfiguration
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 794 — Capacities_UpdateOverageConfiguration

## 1. Enabling overage

A capacity admin calls `fabric/794` with `state` `Enabled` and a `thresholdCapacityUnitHours` value, then confirms the result with `fabric/750`.

## 2. Adjusting the threshold

Usage grows, so the admin sends only a higher `thresholdCapacityUnitHours` with `fabric/794`, keeping overage enabled.

## 3. Turning overage off

After a peak period, the admin sets `state` to `Disabled` with `fabric/794`; the threshold resets to 0 and must be sent again when re-enabling.
