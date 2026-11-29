---
plane: Fabric
spotultra_id: "3"
operation_id: Capacities_GetCapacity
capability: capacities/capacities/get
method: GET
path: /v1/capacities/{capacityId}
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 3 — Capacities_GetCapacity

## Operation

GET `/v1/capacities/{capacityId}` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation returns the details of one specific Fabric capacity, identified by its capacity ID in the request path. It is a direct lookup: given a capacity's UUID, it returns that capacity's display name, SKU, Azure region, and current state. It does not search or filter across capacities — the caller must already know which capacity ID to ask for.

## What it returns or changes

The response is a single `Capacity` object with: `id` (the capacity's UUID), `displayName`, `sku`, `region` (the Azure region where the capacity was provisioned), and `state` (the capacity's current state, such as Active or Inactive; additional states may be added over time). The only input is the required path parameter `capacityId`; the call changes no tenant state.

## Who can call it and at what scope

The result is scoped to the single capacity identified by `capacityId`, and the caller must have administrator or contributor permissions on that specific capacity to retrieve it — this is not a tenant-wide lookup. It requires the delegated scope Capacity.Read.All or Capacity.ReadWrite.All. Both users and service principals / managed identities are supported identities for this call.

## Limitations

If the service rate limit is exceeded, the API returns 429 with a `Retry-After` header indicating how many seconds to wait before retrying. No pagination applies, since the response is a single capacity. No other rate limit or preview/beta restriction is stated in the spec or documentation.
