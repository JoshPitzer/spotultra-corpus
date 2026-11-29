---
plane: Fabric
spotultra_id: "47"
operation_id: Domains_GetDomain
capability: domains/domains/get
method: GET
path: /v1/domains/{domainId}
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 47 — Domains_GetDomain

## Operation

GET `/v1/domains/{domainId}` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation returns the details of one specific domain, identified by its domain ID in the request path, as seen through the calling identity's own, standard read access. It is the caller-scoped single-domain lookup, distinct from the Fabric-administrator tenant-wide lookup at the admin path.

The response is a single domain record: its ID, display name, description, and parent domain ID (set when the domain is a subdomain of another domain).

This call does not require Fabric-administrator permissions.

## What it returns or changes

Returns a single `Domain` object: id, displayName, description, and parentDomainId (set when the domain is a subdomain).

## Who can call it and at what scope

Results are scoped to the calling identity's own read access, not tenant-wide. Requires the delegated scope Domain.Read.All. Supported identities: user, service principal, and managed identity. No Fabric-administrator permission is documented for this call, which is what distinguishes it from the tenant-wide administrative lookup.

## Limitations

None stated beyond the standard 429 Too Many Requests response (with a `Retry-After` header) that applies if the service rate limit is exceeded.
