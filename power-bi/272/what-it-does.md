---
plane: PowerBI
spotultra_id: "272"
operation_id: Profiles_UpdateProfile
capability: tenant-identity/service-principal-profiles/update
method: PUT
path: /v1.0/myorg/profiles/{profileId}
host: api.powerbi.com
is_write: true
document: what-it-does
---

# PowerBI 272 — Profiles_UpdateProfile

## Operation

PUT `/v1.0/myorg/profiles/{profileId}` — PowerBI plane, `api.powerbi.com`.

## What it does

This operation renames a Power BI service principal profile, provided that profile belongs to the calling service principal. Service principal profiles are a Power BI Embedded multi-tenancy feature; this call updates the human-readable `displayName` of one specific existing profile identified by its ID, without changing the profile's ID or any workspace, item, or permission it's associated with.

## What it returns or changes

The call changes the `displayName` of the specified profile to the value supplied in the request body's `displayName` field. The response returns a `ServicePrincipalProfile` object with the profile's `id` (unchanged) and its new `displayName`.

## Who can call it and at what scope

This operation is scoped to the calling service principal: it can only rename a profile that belongs to that service principal, not any profile in the tenant. Per the spec and documentation, it can only be called by a service principal.

## Limitations

Can only be called by a service principal.
