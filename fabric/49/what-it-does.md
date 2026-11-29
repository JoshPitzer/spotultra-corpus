---
plane: Fabric
spotultra_id: "49"
operation_id: Domains_AssignDomainWorkspacesByCapacities
capability: domains/domain-workspaces/assign-by-capacities
method: POST
path: /v1/admin/domains/{domainId}/assignWorkspacesByCapacities
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 49 — Domains_AssignDomainWorkspacesByCapacities

## Operation

POST `/v1/admin/domains/{domainId}/assignWorkspacesByCapacities` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation assigns workspaces to a domain indirectly, by naming capacities rather than workspaces. The caller supplies the target domain and a list of capacity IDs; every workspace that resides on any of those capacities is assigned to the domain, without the caller having to name the workspaces individually.

If any of the affected workspaces already belong to a different domain, that preexisting assignment is overridden and the workspace moves to the domain named in this request — unless bulk reassignment has been blocked by domain management tenant settings, in which case the override does not happen for those workspaces. This API runs as a long-running operation: the initial response indicates the operation is in progress rather than completing synchronously.

## What it returns or changes

The request body takes one field, `capacitiesIds`, an array of capacity IDs (UUIDs). A successful call returns 202 Accepted, with a `Location` header pointing to the operation status, a `Retry-After` header, and an `x-ms-operation-id` header for tracking the long-running operation. The tenant-state change is the domain assignment of every workspace found on the named capacities at the time the operation runs.

## Who can call it and at what scope

The caller must be a Fabric administrator, and the required delegated scope is Tenant.ReadWrite.All — this is a tenant-wide administrative operation. Both user identities and service principal / managed identities are supported.

## Limitations

Maximum 10 requests per one minute per principal. This API supports long running operations (LRO).
