---
plane: Fabric
spotultra_id: "750"
operation_id: Capacities_GetOverageConfiguration
capability: capacities/overage-configuration/get
method: GET
path: /v1/capacities/{capacityId}/overageConfiguration
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 750 — Capacities_GetOverageConfiguration

## Operation

GET `/v1/capacities/{capacityId}/overageConfiguration` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

Gets the overage configuration of a Fabric capacity: whether overage is enabled and its capacity unit hours threshold.

## What it returns or changes

This is a read operation and changes nothing. The 200 response has `state` (`Enabled` or `Disabled`) and `thresholdCapacityUnitHours` (0 to 240,000; reset to 0 when overage is disabled).

## Who can call it and at what scope

The call is scoped to one capacity. The caller must have admin permissions on the capacity. Delegated scopes: Capacity.Read.All or Capacity.ReadWrite.All. Users, service principals and managed identities are all supported.

## Limitations

Capacity overage configuration is in Preview. Throttling limits: 500 calls per minute under the unified quota for platform APIs, and 50 calls per minute for this API. A 429 response carries a `Retry-After` header. Documented errors include `CapacityNotFound` and `Unauthorized`. The spec states no other limitations.
