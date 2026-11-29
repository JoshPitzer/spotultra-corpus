---
plane: Fabric
spotultra_id: "48"
operation_id: Domains_AssignDomainWorkspacesByIds
capability: domains/domain-workspaces/assign-by-ids
method: POST
path: /v1/admin/domains/{domainId}/assignWorkspaces
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 48 — Domains_AssignDomainWorkspacesByIds

## Operation

POST `/v1/admin/domains/{domainId}/assignWorkspaces` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation assigns a specific set of workspaces to a domain by listing their workspace IDs. The caller supplies the target domain and a list of workspace IDs in the request body, and each named workspace becomes a member of that domain.

If any of the named workspaces already belong to a different domain, that preexisting assignment is overridden and the workspace moves to the domain named in this request — unless bulk reassignment has been blocked by domain management tenant settings, in which case the override does not happen for those workspaces.

## What it returns or changes

The request body takes one field, `workspacesIds`, an array of workspace IDs (UUIDs). A successful call returns 200 OK with no response body; the tenant-state change is the domain assignment of each listed workspace. There are no optional parameters beyond the required `domainId` path value and the `workspacesIds` body array.

## Who can call it and at what scope

The caller must be a Fabric administrator, and the required delegated scope is Tenant.ReadWrite.All — this is a tenant-wide administrative operation, not scoped to workspaces the caller happens to belong to. Both user identities and service principal / managed identities are supported.

## Limitations

Maximum 10 requests per one minute per principal.
