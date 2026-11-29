---
plane: Fabric
spotultra_id: "62"
operation_id: Domains_ListDomains
capability: domains/domains/list
method: GET
path: /v1/admin/domains
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 62 — Domains_ListDomains

## Operation

GET `/v1/admin/domains` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation returns every domain in the tenant, as a Fabric administrator — tenant-wide, regardless of the calling identity's own visibility into any given domain. It is the current, released admin list-domains call and takes no `preview` query parameter.

Results can be filtered with the optional `nonEmptyOnly` (only domains containing a workspace with at least one item the caller can read) and `withAssignedWorkspacesOnly` (only domains — or their subdomains — with at least one assigned workspace) query parameters. Each returned domain includes its default sensitivity label (`defaultLabelId`) in addition to its ID, display name, description, and parent domain ID.

It is a separate operation from the older preview admin list-domains call at the same path (fabric/64), which Microsoft no longer publishes.

## What it returns or changes

Returns a `DomainsResponse` wrapper object with a `domains` array (id, displayName, description, parentDomainId, defaultLabelId). Optional `nonEmptyOnly` and `withAssignedWorkspacesOnly` query parameters narrow the results.

## Who can call it and at what scope

Results are tenant-wide: every domain in the tenant is returned, regardless of the caller's own access to any given domain. Only a Fabric administrator can make the call, holding either `Tenant.Read.All` or `Tenant.ReadWrite.All` as the delegated scope. Users, service principals and managed identities are all accepted as callers.

## Limitations

Maximum 25 requests per one minute per principal.
