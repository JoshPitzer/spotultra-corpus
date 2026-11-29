---
plane: Fabric
spotultra_id: "59"
operation_id: Domains_UpdateDomain
capability: domains/domains/update
method: PATCH
path: /v1/admin/domains/{domainId}
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 59 — Domains_UpdateDomain

## Operation

PATCH `/v1/admin/domains/{domainId}` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation updates one specific domain's display name, description, and/or default sensitivity label, identified by its domain ID in the request path, as a Fabric administrator — tenant-wide, independent of the caller's own access to that domain. It is the current, released admin update-domain call and takes no `preview` query parameter.

Any of the three request-body fields can be supplied to change that attribute; setting `defaultLabelId` to the empty UUID clears the domain's default sensitivity label. On success, the updated domain record (including its `defaultLabelId`) is returned.

It is a separate operation from the older preview admin update-domain call at the same path (fabric/61), which Microsoft no longer publishes.

## What it returns or changes

Accepts an optional `displayName`, `description`, and/or `defaultLabelId` in the request body; changes only the fields supplied. Returns the updated `Domain` object, including its `defaultLabelId`.

## Who can call it and at what scope

This is a tenant-wide administrative effect: it updates the specified domain regardless of the caller's own access to it. Permissions: the caller must be a Fabric administrator. Requires the delegated scope Tenant.ReadWrite.All. Supported identities: user, service principal, and managed identity.

## Limitations

Maximum 25 requests per one minute per principal.
