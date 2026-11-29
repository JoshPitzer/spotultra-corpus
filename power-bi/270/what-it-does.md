---
plane: PowerBI
spotultra_id: "270"
operation_id: Profiles_DeleteProfile
capability: tenant-identity/service-principal-profiles/delete
method: DELETE
path: /v1.0/myorg/profiles/{profileId}
host: api.powerbi.com
is_write: true
document: what-it-does
---

# PowerBI 270 — Profiles_DeleteProfile

## Operation

DELETE `/v1.0/myorg/profiles/{profileId}` — PowerBI plane, `api.powerbi.com`.

## What it does

This operation permanently deletes a Power BI service principal profile, provided that profile belongs to the calling service principal. Service principal profiles are a Power BI Embedded multi-tenancy feature; deleting one removes that isolated identity, along with its association to whatever workspaces or items it owned within the multi-tenancy solution.

## What it returns or changes

The call removes the specified profile from the calling service principal's set of profiles. On success it returns 200 OK with no described response body. The profile's `id` can no longer be used in subsequent calls once deleted.

## Who can call it and at what scope

This operation is scoped to the calling service principal: it can only delete a profile that belongs to that service principal, not any profile in the tenant. Per the spec and documentation, it can only be called by a service principal — no Fabric administrator role or tenant-wide delegated scope is documented for it, unlike the admin variant of this delete, which requires the caller to be a Fabric administrator and to present the `Tenant.ReadWrite.All` scope, and which reaches profiles tenant-wide via a separate `/admin/` path.

## Limitations

Can only be called by a service principal.
