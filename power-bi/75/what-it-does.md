---
plane: PowerBI
spotultra_id: "75"
operation_id: Capacities_GetCapacities
capability: capacities/capacities/list
method: GET
path: /v1.0/myorg/capacities
host: api.powerbi.com
is_write: false
document: what-it-does
---

# PowerBI 75 — Capacities_GetCapacities

## Operation

GET `/v1.0/myorg/capacities` — PowerBI plane, `api.powerbi.com`.

## What it does

This operation returns a list of the capacities that the calling user has access to. It is the Power BI REST API's equivalent of listing capacities, issued against `api.powerbi.com` rather than the Fabric plane. The call can also be made by a service principal profile, in which case the profile creator must have capacity permissions.

## What it returns or changes

The response is a `Capacities` object (an OData response wrapper) with a `value` array of `Capacity` items. Each item includes: `id`, `displayName`, `admins` (an array of capacity admins), `sku`, `state`, `region`, and `capacityUserAccessRight` (the access right — None, Assign, or Admin — that the caller has on that capacity). The call takes no parameters and changes no tenant state.

A capacity can also include an optional `users` array. An empty array alone does not establish that nobody has access. For an access inventory, the separate admin operation PowerBI 16 (`Capacities_GetCapacityUsersAsAdmin`) lists the users of one capacity.

## Who can call it and at what scope

Results are scoped to the calling user (or, when called by a service principal profile, to that profile): the operation returns only the capacities the caller has access to, not every capacity in the tenant. It requires the delegated scope Capacity.Read.All or Capacity.ReadWrite.All. When called by a service principal profile, the profile creator must have capacity permissions.

## Limitations

None stated.
