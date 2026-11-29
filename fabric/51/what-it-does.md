---
plane: Fabric
spotultra_id: "51"
operation_id: Domains_ListRoleAssignments
capability: user-access/domain-role-assignments/list
method: GET
path: /v1/admin/domains/{domainId}/roleAssignments
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 51 — Domains_ListRoleAssignments

## Operation

GET `/v1/admin/domains/{domainId}/roleAssignments` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This is a tenant-admin operation under `/admin/` that returns the current list of role assignments on a specific Fabric domain, identified by its domain ID. Each entry pairs a principal — a user, security group, service principal, service principal profile, or the entire tenant — with the domain role that principal currently holds: Admin or Contributor.

This gives a governance-level view of who can administer or contribute to a domain, independent of whether the caller personally holds any role on that domain. The result set is paginated: a `continuationToken` can be supplied to retrieve subsequent pages, and the response carries forward a `continuationUri` and `continuationToken` when more records remain.

## What it returns or changes

The response (`DomainRoleAssignments`) contains `value` — an array of `DomainRoleAssignment` objects, each with a `role` (Admin or Contributor) and a `principal` describing the assigned identity (with its type, id, and display name; the type is one of five discriminated kinds — User, ServicePrincipal, Group, ServicePrincipalProfile, or EntireTenant). It also carries `continuationToken` and `continuationUri` for paging; these are omitted once there are no more records. This is a read-only call: it changes no tenant state.

## Who can call it and at what scope

This is a tenant-admin operation: the caller must be a Fabric administrator, and the results reflect the domain's actual role assignments tenant-wide rather than only what the caller personally administers. The caller needs the delegated scope Tenant.Read.All or Tenant.ReadWrite.All. Supported identities are Microsoft Entra users, service principals, and managed identities.

## Limitations

The service returns a 429 status with a `Retry-After` header when the rate limit is exceeded; no specific numeric rate limit is stated for this operation. Results are paginated via `continuationToken`/`continuationUri`. Documented error codes include DomainNotFound (the provided domain was not found) and UnknownError.
