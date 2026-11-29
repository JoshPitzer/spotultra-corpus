---
plane: Fabric
spotultra_id: "63"
operation_id: Domains_CreateDomain
capability: domains/domains/create
method: POST
path: /v1/admin/domains
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 63 — Domains_CreateDomain

## Operation

POST `/v1/admin/domains` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation creates a new domain — or a new subdomain, when a parent domain ID is supplied — as a Fabric administrator, tenant-wide. It is the current, released admin create-domain call and takes no `preview` query parameter.

The request body requires a display name (up to 40 characters) and accepts an optional description (up to 256 characters) and an optional parent domain ID to create the new domain as a subdomain of an existing one. On success, the newly created domain record is returned.

It is a separate operation from the older preview admin create-domain call at the same path (fabric/65), which Microsoft no longer publishes.

## What it returns or changes

Requires a `displayName` in the request body; accepts optional `description` and `parentDomainId` (to create a subdomain). Returns the newly created `Domain` object (201 Created).

## Who can call it and at what scope

This is a tenant-wide administrative effect: the new domain is created independent of any pre-existing caller access (there is none yet). Permissions: the caller must be a Fabric administrator. Requires the delegated scope Tenant.ReadWrite.All. Supported identities: user, service principal, and managed identity.

## Limitations

Maximum 25 requests per one minute per principal.
