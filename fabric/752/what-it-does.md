---
plane: Fabric
spotultra_id: "752"
operation_id: SurgeProtection_GetCapacitySurgeProtection
capability: capacities/surge-protection/get
method: GET
path: /v1/capacities/{capacityId}/surgeProtection
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 752 — SurgeProtection_GetCapacitySurgeProtection

## Operation

GET `/v1/capacities/{capacityId}/surgeProtection` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

Gets the surge protection configuration of a Fabric capacity: whether it is enabled and the background utilization thresholds at which background operations are rejected and protection turns off again.

Surge protection lets a capacity administrator reject background operations once utilization crosses a threshold, to keep the capacity out of deep throttling.

## What it returns or changes

This is a read operation and changes nothing. The 200 response has `state` (`Enabled` or `Disabled`), `rejectionThreshold` (15 to 100, the 24-hour background utilization percentage at which background operations are rejected) and `recoveryThreshold` (the percentage at which protection deactivates, above 5 and below the rejection threshold). Both thresholds are present only when `state` is `Enabled`; a capacity that was never configured returns `Disabled` with no thresholds.

## Who can call it and at what scope

The call is scoped to one capacity. The caller must have administrator permissions on the capacity. Delegated scopes: Capacity.Read.All or Capacity.ReadWrite.All. Users, service principals and managed identities are all supported.

## Limitations

Throttling limits: 500 calls per minute under the unified quota for platform APIs, and 50 calls per minute for this API. A 429 response carries a `Retry-After` header. Documented errors include `InsufficientPrivileges` and `UnknownError`. No preview status is stated.
