---
plane: Fabric
spotultra_id: "58"
operation_id: Domains_GetDomain
capability: domains/domains/get
method: GET
path: /v1/admin/domains/{domainId}
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 58 — Domains_GetDomain

## Operation

GET `/v1/admin/domains/{domainId}` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation returns the details of one specific domain, identified by its domain ID in the request path, as a Fabric administrator — tenant-wide, independent of the caller's own visibility into that domain. It is the current, released admin get-domain call and takes no `preview` query parameter.

The response includes the domain's default sensitivity label (`defaultLabelId`) in addition to its ID, display name, description, and parent domain ID — a field the caller-scoped lookup does not return.

It is a separate operation from the older preview admin get-domain call at the same path (fabric/60), which Microsoft no longer publishes.

## What it returns or changes

Returns a single `Domain` object: id, displayName, description, parentDomainId, and defaultLabelId (the domain's default sensitivity label).

## Who can call it and at what scope

Results are tenant-wide: this operation retrieves the specified domain regardless of the caller's own access to it. Permissions: the caller must be a Fabric administrator. Requires the delegated scope Tenant.Read.All or Tenant.ReadWrite.All. Supported identities: user, service principal, and managed identity.

## Limitations

Maximum 25 requests per one minute per principal.
