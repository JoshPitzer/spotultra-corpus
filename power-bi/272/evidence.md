---
plane: PowerBI
spotultra_id: "272"
operation_id: Profiles_UpdateProfile
capability: tenant-identity/service-principal-profiles/update
method: PUT
path: /v1.0/myorg/profiles/{profileId}
host: api.powerbi.com
is_write: true
document: evidence
---

# PowerBI 272 — Profiles_UpdateProfile

## Spec source

`tools/sources/authoring/tenant-identity/actions/service-principal-profiles.json` — the operation located by `"x-spotultra-spotultra-id": "272"` on the PowerBI plane.

## Documentation sources

### `tools/sources/authoring/tenant-identity/actions/service-principal-profiles.json` (spec record)

Limitations: Can only be called by a service principal. (`paths["/v1.0/myorg/profiles/{profileId}"]["put"].description`)

### https://learn.microsoft.com/en-us/rest/api/power-bi/profiles/update-profile

Updates the specified service principal profile name. Updates the specified profile name if it exists and belongs to service principal caller.
URI: `PUT https://api.powerbi.com/v1.0/myorg/profiles/{profileId}`.
URI parameter: `profileId` (path, required, uuid) — the service principal profile ID.
Request body: `CreateOrUpdateProfileRequest` with a `displayName` string field — the service principal profile name.
Response 200 OK returns `ServicePrincipalProfile` with `id` (uuid) and `displayName`.
The sample sends `PUT /v1.0/myorg/profiles/{profileId}` with a body holding the required `displayName` string, and the 200 response returns the profile object with `id` (uuid string, always present) and `displayName` (string).

## Service behaviour — a rename to the current name is refused

A rename that carries the profile's current `displayName` is refused with HTTP 400, message
`PowerBIEntityAlreadyExistsException`. That suggests profile display names are unique for a
service principal; this is a reading of the refusal, not a Microsoft statement, and the Microsoft
page named above states no uniqueness constraint. The value instruction therefore requires a new
name that differs from the current one and says the service refuses a rename to the existing
name, without attributing a constraint to Microsoft.

`body:displayName` is required by the operation contract, as on `power-bi/269`, and the value
instruction never tells the client to leave it unfilled.
