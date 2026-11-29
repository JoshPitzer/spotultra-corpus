---
plane: Fabric
spotultra_id: "56"
operation_id: Domains_UnassignDomainWorkspacesByIds
capability: domains/domain-workspaces/unassign-by-ids
method: POST
path: /v1/admin/domains/{domainId}/unassignWorkspaces
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 56 — Domains_UnassignDomainWorkspacesByIds

## Operation

POST `/v1/admin/domains/{domainId}/unassignWorkspaces` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation removes a specific set of workspaces from a domain by listing their workspace IDs. The caller supplies the domain and a list of workspace IDs in the request body, and each named workspace is unassigned from that domain, while any other workspaces still assigned to the domain remain untouched.

## What it returns or changes

The request body takes one field, `workspacesIds`, an array of workspace IDs (UUIDs). A successful call returns 200 OK with no response body; the tenant-state change is the removal of the domain assignment for each listed workspace. The workspaces themselves are not deleted, only their membership in this domain is removed.

## Who can call it and at what scope

The caller must be a Fabric administrator, and the required delegated scope is Tenant.ReadWrite.All — this is a tenant-wide administrative operation, not scoped to workspaces the caller happens to belong to. Both user identities and service principal / managed identities are supported.

## Limitations

Maximum 25 requests per one minute per principal.
