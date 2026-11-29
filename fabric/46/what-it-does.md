---
plane: Fabric
spotultra_id: "46"
operation_id: Domains_DeleteDomain
capability: domains/domains/delete
method: DELETE
path: /v1/admin/domains/{domainId}
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 46 — Domains_DeleteDomain

## Operation

DELETE `/v1/admin/domains/{domainId}` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation permanently deletes one domain from the tenant, identified by its domain ID in the request path. It is a Fabric-administrator, tenant-wide write operation — it removes the domain object itself.

There is no request body. A successful call returns 200 OK with no response body; the domain is removed.

This is the only delete operation for domains — a hard removal by ID, not a listing, lookup, creation, or update.

## What it returns or changes

No response body. The domain identified by `domainId` is removed from the tenant's set of domains.

## Who can call it and at what scope

This is a tenant-wide administrative effect, not scoped to the caller's own domains. Only a Fabric administrator can make the call, and it needs the delegated scope `Tenant.ReadWrite.All`. Users, service principals and managed identities are all accepted as callers.

## Limitations

Maximum 25 requests per one minute per principal.
