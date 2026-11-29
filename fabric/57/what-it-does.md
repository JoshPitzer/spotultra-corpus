---
plane: Fabric
spotultra_id: "57"
operation_id: Domains_ListDomainWorkspaces
capability: domains/domain-workspaces/list-workspaces
method: GET
path: /v1/admin/domains/{domainId}/workspaces
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 57 — Domains_ListDomainWorkspaces

## Operation

GET `/v1/admin/domains/{domainId}/workspaces` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation returns the list of workspaces currently assigned to a specified domain. The caller supplies the domain ID, and the response returns each workspace's ID and display name for every workspace that is a member of that domain at the time of the call. It makes no changes to tenant state — it is a read-only lookup.

## What it returns or changes

The response is a `DomainWorkspaces` object containing a `value` array of workspace entries, each with an `id` (UUID) and `displayName`. Because the API supports pagination, the response also carries a `continuationToken` and `continuationUri` for retrieving the next page of results; both are omitted once there are no more records. The optional `continuationToken` query parameter is used to request the next page after the first.

## Who can call it and at what scope

The caller must be a Fabric administrator, and the required delegated scope is Tenant.Read.All or Tenant.ReadWrite.All — this is a tenant-wide administrative read, returning the workspaces assigned to the named domain regardless of which workspaces the caller personally belongs to. Both user identities and service principal / managed identities are supported.

## Limitations

Maximum 25 requests per one minute per principal. This API supports pagination.
