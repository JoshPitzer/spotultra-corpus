---
plane: Fabric
spotultra_id: "55"
operation_id: Domains_UnassignAllDomainWorkspaces
capability: domains/domain-workspaces/unassign-all
method: POST
path: /v1/admin/domains/{domainId}/unassignAllWorkspaces
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 55 — Domains_UnassignAllDomainWorkspaces

## Operation

POST `/v1/admin/domains/{domainId}/unassignAllWorkspaces` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation removes every workspace currently assigned to a domain in a single call. The caller supplies only the domain ID; no workspace selection is involved, and no workspaces are named — the domain is cleared of all of its workspace assignments entirely.

## What it returns or changes

There is no request body; the only input is the `domainId` path parameter. A successful call returns 200 OK with no response body. The tenant-state change is that every workspace formerly assigned to the domain is unassigned from it; the workspaces themselves are not deleted or otherwise altered, only their domain membership is removed.

## Who can call it and at what scope

The caller must be a Fabric administrator, and the required delegated scope is Tenant.ReadWrite.All — this is a tenant-wide administrative operation, affecting every workspace assigned to the named domain regardless of which workspaces the caller personally works in. Both user identities and service principal / managed identities are supported.

## Limitations

Maximum 10 requests per one minute per principal.
