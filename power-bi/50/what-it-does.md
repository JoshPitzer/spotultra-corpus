---
plane: PowerBI
spotultra_id: "50"
operation_id: Profiles_DeleteProfileAsAdmin
capability: tenant-identity/service-principal-profiles/delete
method: DELETE
path: /v1.0/myorg/admin/profiles/{profileId}
host: api.powerbi.com
is_write: true
document: what-it-does
---

# PowerBI 50 — Profiles_DeleteProfileAsAdmin

## Operation

DELETE `/v1.0/myorg/admin/profiles/{profileId}` — PowerBI plane, `api.powerbi.com`.

## What it does

This operation permanently deletes a Power BI service principal profile as a tenant administrator action, reaching the profile through the admin API rather than through the caller's own set of profiles. Service principal profiles are a Power BI Embedded multi-tenancy feature; this admin delete can remove any such profile in the tenant, regardless of which service principal owns it.

## What it returns or changes

The call removes the specified profile from the tenant. On success it returns 200 OK with no described response body. Once deleted, the profile's `id` can no longer be used in subsequent calls, whether by the owning service principal or by an admin.

## Who can call it and at what scope

This is a tenant-wide admin operation: it can delete any service principal profile in the organization, not only profiles owned by the caller. The documentation states the caller must be a Fabric administrator, with the `Tenant.ReadWrite.All` delegated scope — unlike the caller-scoped delete of this same resource, which can only be performed by a service principal against its own profile through a separate, non-admin path, and unlike the admin listing operation for this resource, which additionally permits a service principal to call it.

## Limitations

Maximum 200 requests per hour.
