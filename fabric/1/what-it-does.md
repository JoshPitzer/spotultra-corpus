---
plane: Fabric
spotultra_id: "1"
operation_id: Capacities_ListCapacities
capability: capacities/capacities/list
method: GET
path: /v1/capacities
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 1 — Capacities_ListCapacities

## Operation

GET `/v1/capacities` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation returns a list of the Fabric capacities that the calling principal can access, whether as an administrator or as a contributor. A capacity is the underlying compute resource that Fabric and Power BI workloads run on. The response is a page of capacity records, and results can span multiple pages: the operation supports pagination through an optional `continuationToken` query parameter, and a response that has more records to return includes a `continuationToken` and a `continuationUri` for retrieving the next page.

Each capacity record in the response reports the capacity's ID, display name, SKU, Azure region, and current state (for example Active or Inactive).

## What it returns or changes

The response is a `Capacities` object with a `value` array of `Capacity` items. Each item carries: `id` (the capacity's UUID), `displayName`, `sku` (the capacity SKU), `region` (the Azure region where the capacity was provisioned), and `state` (the capacity's current state, such as Active or Inactive; additional states may be added over time). The only request input is the optional `continuationToken`, used to fetch the next page of an in-progress listing; it changes nothing about tenant state.

## Who can call it and at what scope

Results are scoped to the calling principal: the operation returns only the capacities that principal can access, either as administrator or as contributor — not every capacity in the tenant. It requires the delegated scope Capacity.Read.All or Capacity.ReadWrite.All. Both users and service principals / managed identities are supported identities for this call.

## Limitations

Results are paginated; a caller follows `continuationToken`/`continuationUri` to retrieve additional pages when present. If the service rate limit is exceeded, the API returns 429 with a `Retry-After` header indicating how many seconds to wait before retrying. No other rate limit or preview/beta restriction is stated in the spec or documentation.
