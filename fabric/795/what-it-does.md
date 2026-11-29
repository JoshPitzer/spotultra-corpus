---
plane: Fabric
spotultra_id: "795"
operation_id: SurgeProtection_UpdateCapacitySurgeProtection
capability: capacities/surge-protection/update
method: PATCH
path: /v1/capacities/{capacityId}/surgeProtection
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 795 — SurgeProtection_UpdateCapacitySurgeProtection

## Operation

PATCH `/v1/capacities/{capacityId}/surgeProtection` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

Updates the surge protection configuration of a Fabric capacity: turns it on or off and sets the background utilization thresholds for rejecting background operations and for recovery.

Omitted properties stay unchanged. When enabling surge protection on a capacity that was never configured, both `rejectionThreshold` and `recoveryThreshold` must be sent in the same request. Setting `state` to `Disabled` clears the stored thresholds.

## What it returns or changes

This operation changes the capacity's surge protection settings. The request accepts `state` (`Enabled` or `Disabled`), `rejectionThreshold` (15 to 100) and `recoveryThreshold` (above 5 and strictly below `rejectionThreshold`). The 200 response returns the resulting configuration with the same three members.

## Who can call it and at what scope

The call is scoped to one capacity. The caller must have administrator permissions on the capacity. Delegated scope: Capacity.ReadWrite.All. Users, service principals and managed identities are all supported.

## Limitations

Throttling limits: 500 calls per minute under the unified quota for platform APIs, and 50 calls per minute for this API. A 429 response carries a `Retry-After` header. Documented errors include `InvalidParameter` (for example, a threshold out of range or thresholds missing when enabling an unconfigured capacity), `InsufficientPrivileges` and `UnknownError`. No preview status is stated.
