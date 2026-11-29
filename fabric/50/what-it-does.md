---
plane: Fabric
spotultra_id: "50"
operation_id: Domains_AssignDomainWorkspacesByPrincipals
capability: domains/domain-workspaces/assign-by-principals
method: POST
path: /v1/admin/domains/{domainId}/assignWorkspacesByPrincipals
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 50 — Domains_AssignDomainWorkspacesByPrincipals

## Operation

POST `/v1/admin/domains/{domainId}/assignWorkspacesByPrincipals` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation assigns workspaces to a domain indirectly, by naming security principals rather than workspaces. The caller supplies the target domain and a list of principals (users, service principals, groups, service principal profiles, or the entire tenant); any workspace where one of the named principals holds admin permission is assigned to the domain, without the caller having to name the workspaces individually.

If any of the affected workspaces already belong to a different domain, that preexisting assignment is overridden and the workspace moves to the domain named in this request — unless bulk reassignment has been blocked by domain management tenant settings, in which case the override does not happen for those workspaces. This API runs as a long-running operation: the initial response indicates the operation is in progress rather than completing synchronously.

## What it returns or changes

The request body takes one field, `principals`, an array of principal objects. Each principal carries an `id`, an optional `displayName`, and a `type` (User, ServicePrincipal, Group, ServicePrincipalProfile, or EntireTenant), with type-specific detail objects for some types. A successful call returns 202 Accepted, with a `Location` header pointing to the operation status, a `Retry-After` header, and an `x-ms-operation-id` header for tracking the long-running operation. The tenant-state change is the domain assignment of every workspace where a named principal has admin permission at the time the operation runs.

## Who can call it and at what scope

The caller must be a Fabric administrator, and the required delegated scope is Tenant.ReadWrite.All — this is a tenant-wide administrative operation. Both user identities and service principal / managed identities are supported.

## Limitations

Maximum 10 requests per one minute per principal. This API supports long running operations (LRO).
