---
plane: PowerBI
spotultra_id: "49"
operation_id: Profiles_GetProfilesAsAdmin
capability: tenant-identity/service-principal-profiles/list
method: GET
path: /v1.0/myorg/admin/profiles
host: api.powerbi.com
is_write: false
document: what-it-does
---

# PowerBI 49 — Profiles_GetProfilesAsAdmin

## Operation

GET `/v1.0/myorg/admin/profiles` — PowerBI plane, `api.powerbi.com`.

## What it does

This operation returns the service principal profiles that exist across the entire organization, regardless of which service principal owns each one. Service principal profiles are a Power BI Embedded multi-tenancy feature, and this admin listing lets a tenant administrator see every such profile in the tenant, not just profiles belonging to the caller.

Optional query parameters narrow the results: `$filter` supports filtering by `id`, `displayName`, or `servicePrincipalId` using the `eq` operator, `$top` limits the page size (1 to 5000), and `$skip` pages beyond the first 5000 results when combined with `$top`.

## What it returns or changes

The response is an `AdminServicePrincipalProfiles` OData wrapper with a `value` array of `AdminServicePrincipalProfile` entries. Each entry includes the profile's `id`, its `displayName`, and — unlike the caller-scoped listing — a `servicePrincipalId` field identifying which service principal in the tenant owns that profile. Nothing in the tenant is changed by this call.

## Who can call it and at what scope

This is a tenant-wide admin operation: it returns service principal profiles belonging to any service principal in the organization, not only profiles owned by the caller. The caller must be a Fabric administrator, or authenticate using a service principal, and must present the `Tenant.Read.All` or `Tenant.ReadWrite.All` delegated scope.

## Limitations

Maximum 200 requests per hour.
