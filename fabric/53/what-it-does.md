---
plane: Fabric
spotultra_id: "53"
operation_id: Domains_RoleAssignmentsBulkUnassign
capability: user-access/domain-role-assignments/bulk-unassign
method: POST
path: /v1/admin/domains/{domainId}/roleAssignments/bulkUnassign
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 53 — Domains_RoleAssignmentsBulkUnassign

## Operation

POST `/v1/admin/domains/{domainId}/roleAssignments/bulkUnassign` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This is a tenant-admin write operation under `/admin/` that removes a batch of principals — users, security groups, service principals, service principal profiles, or the entire tenant — from a specified role (Admin or Contributor) on a Fabric domain, identified by its domain ID. It is used to revoke domain governance rights in bulk rather than one principal at a time.

The caller submits a request naming the role type (Admin or Contributor) and a list of principals; the domain then removes every listed principal from that role. This works for any domain in the tenant, not just domains the caller happens to already administer through some other mechanism — authority comes from the caller's Fabric administrator role.

## What it returns or changes

On success the operation returns 200 OK with no response body; the tenant-state change is that every principal in the `principals` array of the request is removed from the domain role specified by `type` (Admin or Contributor). If a listed principal is not currently assigned to the domain with that role, the service returns the PrincipalWithDomainRoleAssignmentNotFound error; unassigning admin roles for unsupported principal types returns UnsupportedPrincipalTypeForDomainAdminAssignment.

## Who can call it and at what scope

This is a tenant-admin operation: the caller must be a Fabric administrator, and its effects apply to the domain tenant-wide rather than being limited to domains the caller already has a personal relationship with. The caller needs the delegated scope Tenant.ReadWrite.All. Supported identities are Microsoft Entra users, service principals, and managed identities.

## Limitations

Maximum 25 requests per one minute per principal. The service returns a 429 status with a `Retry-After` header when this rate limit is exceeded. Documented error codes include PrincipalWithDomainRoleAssignmentNotFound, UnsupportedPrincipalTypeForDomainAdminAssignment, and UnknownError.
