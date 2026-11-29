---
plane: Fabric
spotultra_id: "794"
operation_id: Capacities_UpdateOverageConfiguration
capability: capacities/overage-configuration/update
method: PATCH
path: /v1/capacities/{capacityId}/overageConfiguration
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 794 — Capacities_UpdateOverageConfiguration

## Operation

PATCH `/v1/capacities/{capacityId}/overageConfiguration` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

Updates the overage configuration of a Fabric capacity: turns overage on or off and sets its capacity unit hours threshold.

At least one property must be sent. Setting `state` to `Disabled` resets `thresholdCapacityUnitHours` to 0. Setting `state` to `Enabled` needs a threshold above 0, sent in the same request or already configured. Setting the threshold to 0 disables overage.

## What it returns or changes

This operation changes the capacity's overage settings. The request accepts `state` (`Enabled` or `Disabled`) and `thresholdCapacityUnitHours` (0 to 240,000). The 200 response returns the resulting configuration with the same two members.

## Who can call it and at what scope

The call is scoped to one capacity. The caller must have admin permissions on the capacity. Delegated scope: Capacity.ReadWrite.All. Users, service principals and managed identities are all supported.

## Limitations

Capacity overage configuration is in Preview. Throttling limits: 500 calls per minute under the unified quota for platform APIs, and 50 calls per minute for this API. A 429 response carries a `Retry-After` header. Documented errors include `CapacityNotFound`, `Unauthorized` and `InvalidRequest`. The spec states no other limitations.
