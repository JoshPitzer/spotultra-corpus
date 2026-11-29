---
plane: Fabric
spotultra_id: "54"
operation_id: Domains_SyncRoleAssignmentsToSubdomains
capability: user-access/domain-role-assignments/sync-to-subdomains
method: POST
path: /v1/admin/domains/{domainId}/roleAssignments/syncToSubdomains
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 54 — Domains_SyncRoleAssignmentsToSubdomains

## Operation

POST `/v1/admin/domains/{domainId}/roleAssignments/syncToSubdomains` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This is a tenant-admin write operation under `/admin/` that propagates a specified domain's existing role assignments — for a given role, Admin or Contributor — down onto that domain's subdomains, identified by the parent domain's ID. Rather than assigning or removing individual principals, this operation copies the parent domain's current membership for the chosen role onto every subdomain beneath it, keeping governance consistent across a domain hierarchy without manually re-assigning each subdomain.

The caller specifies which role's assignments to synchronize; the domain's current holders of that role are then reflected on its subdomains. This works for any domain the caller administers in the tenant, and the effect is tenant-wide rather than confined to a single subdomain.

## What it returns or changes

On success the operation returns 200 OK with no response body; the tenant-state change is that the specified domain's current role assignments for the given role are synchronized onto its subdomains. Documented error codes include SyncingAdminsToSubdomainsIsNotSupported, which the service returns for an unsupported attempt to sync the Admin role, and DomainNotFound if the parent domain does not exist.

## Who can call it and at what scope

This is a tenant-admin operation: the caller must be a Fabric administrator, and its effects apply across the domain's subdomain hierarchy tenant-wide rather than being limited to a subdomain the caller personally administers. The caller needs the delegated scope Tenant.ReadWrite.All. Supported identities are Microsoft Entra users, service principals, and managed identities.

## Limitations

The service returns a 429 status with a `Retry-After` header when the rate limit is exceeded; no specific numeric rate limit is stated for this operation. Documented error codes include SyncingAdminsToSubdomainsIsNotSupported (syncing admins to subdomains is not supported), DomainNotFound, and UnknownError.
