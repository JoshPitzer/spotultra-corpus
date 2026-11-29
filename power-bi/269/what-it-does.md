---
plane: PowerBI
spotultra_id: "269"
operation_id: Profiles_CreateProfile
capability: tenant-identity/service-principal-profiles/create
method: POST
path: /v1.0/myorg/profiles
host: api.powerbi.com
is_write: true
document: what-it-does
---

# PowerBI 269 — Profiles_CreateProfile

## Operation

POST `/v1.0/myorg/profiles` — PowerBI plane, `api.powerbi.com`.

## What it does

This operation creates a new Power BI service principal profile owned by the calling service principal. Service principal profiles are a Power BI Embedded multi-tenancy feature that lets one service principal manage many independent identities, typically one per end customer, for workspace and item ownership within an embedding solution. Calling this operation adds a brand-new profile under the calling service principal.

The caller supplies a `displayName` for the new profile in the request body; Power BI generates and returns the profile's `id`.

## What it returns or changes

The call creates a new `ServicePrincipalProfile` belonging to the calling service principal, adding one to that service principal's set of profiles. The response returns the new profile's `id` (a uuid) and its `displayName`.

## Who can call it and at what scope

This operation is scoped to the calling service principal: the new profile is created under that service principal, not under the tenant generally. Per the spec and documentation, it can only be called by a service principal.

## Limitations

Can only be called by a service principal. A single service principal can have at most 100,000 profiles.
