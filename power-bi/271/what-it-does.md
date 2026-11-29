---
plane: PowerBI
spotultra_id: "271"
operation_id: Profiles_GetProfile
capability: tenant-identity/service-principal-profiles/get
method: GET
path: /v1.0/myorg/profiles/{profileId}
host: api.powerbi.com
is_write: false
document: what-it-does
---

# PowerBI 271 — Profiles_GetProfile

## Operation

GET `/v1.0/myorg/profiles/{profileId}` — PowerBI plane, `api.powerbi.com`.

## What it does

This operation retrieves a single Power BI service principal profile by its ID, provided that profile belongs to the calling service principal. Service principal profiles are a Power BI Embedded multi-tenancy feature, and this call is the direct, by-ID lookup for one of them rather than a search or a full listing.

If the specified `profileId` doesn't exist or doesn't belong to the calling service principal, the call does not return it.

## What it returns or changes

The response is a `ServicePrincipalProfile` object with the profile's `id` (a uuid) and its `displayName`. Nothing in the tenant is changed by this call.

## Who can call it and at what scope

This operation is scoped to the calling service principal: it only returns a profile that belongs to that service principal, not any profile in the tenant. Per the spec and documentation, it can only be called by a service principal.

## Limitations

Can only be called by a service principal.
