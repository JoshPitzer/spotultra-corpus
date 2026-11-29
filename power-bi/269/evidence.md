---
plane: PowerBI
spotultra_id: "269"
operation_id: Profiles_CreateProfile
capability: tenant-identity/service-principal-profiles/create
method: POST
path: /v1.0/myorg/profiles
host: api.powerbi.com
is_write: true
document: evidence
---

# PowerBI 269 — Profiles_CreateProfile

## Spec source

`tools/sources/authoring/tenant-identity/actions/service-principal-profiles.json` — the operation located by `"x-spotultra-spotultra-id": "269"` on the PowerBI plane.

## Documentation sources

### `tools/sources/authoring/tenant-identity/actions/service-principal-profiles.json` (spec record)

Limitations: Can only be called by a service principal. The maximum number of profiles a single service principal can have, is 100,000. (`paths["/v1.0/myorg/profiles"]["post"].description`)

### https://learn.microsoft.com/en-us/rest/api/power-bi/profiles/create-profile

Creates a new service principal profile. Creates a new profile that belongs to service principal caller.
URI: `POST https://api.powerbi.com/v1.0/myorg/profiles`.
Request body: `CreateOrUpdateProfileRequest` with a `displayName` string field — the service principal profile name.
Response 200 OK returns `ServicePrincipalProfile` with `id` (uuid) and `displayName`.
The sample request body carries only `displayName` (string, required), and the 200 OK response returns a `ServicePrincipalProfile` with a new `id` (uuid, always present) and the same `displayName`.

## Request contract — the display name is required

`body:displayName` is required by the operation contract, and the value instruction directs the
client to ask for the profile name in business terms; it never tells the client to leave the
member unfilled. With a display name the service answers HTTP 200 with an `id` and a
`displayName` equal to the value sent.

The Microsoft page named above describes `displayName` on the `CreateOrUpdateProfileRequest` body
as the service principal profile name. It states no additional constraint on the value, and none
is asserted here.
