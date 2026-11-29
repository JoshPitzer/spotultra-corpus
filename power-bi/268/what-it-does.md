---
plane: PowerBI
spotultra_id: "268"
operation_id: Profiles_GetProfiles
capability: tenant-identity/service-principal-profiles/list
method: GET
path: /v1.0/myorg/profiles
host: api.powerbi.com
is_write: false
document: what-it-does
---

# PowerBI 268 — Profiles_GetProfiles

## Operation

GET `/v1.0/myorg/profiles` — PowerBI plane, `api.powerbi.com`.

## What it does

This operation lists the Power BI service principal profiles that belong to the calling service principal. Service principal profiles are a Power BI Embedded multi-tenancy feature: a single service principal can hold many profiles, and each profile acts as its own isolated identity for workspace and item ownership within the multi-tenant embedding solution. This call returns the caller's own set of these profiles.

Optional query parameters narrow the results: `$filter` retrieves a profile by its `displayName`, `$top` limits the number of results returned, and `$skip` skips over a number of results for paging through a larger set.

The call only reads existing profiles; it does not create, rename, or remove anything.

## What it returns or changes

The response is a `ServicePrincipalProfiles` OData wrapper with a `value` array of `ServicePrincipalProfile` entries. Each entry has an `id` (a uuid) and a `displayName`. Nothing in the tenant is changed by this call.

## Who can call it and at what scope

This operation is scoped to the calling service principal: it returns only the profiles that belong to that service principal, not every profile in the tenant. Per the spec and documentation, it can only be called by a service principal — no separate delegated scope or administrator role is documented for it, unlike the tenant-wide admin variant of this listing.

## Limitations

Can only be called by a service principal.
