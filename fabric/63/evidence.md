---
plane: Fabric
spotultra_id: "63"
operation_id: Domains_CreateDomain
capability: domains/domains/create
method: POST
path: /v1/admin/domains
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 63 — Domains_CreateDomain

## Spec source

`tools/sources/authoring/domains/actions/domains.json` — the operation located by `"x-spotultra-spotultra-id": "63"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/domains/actions/domains.json` (spec record)

Summary: "Creates a new domain." (`paths["/v1/admin/domains"]["post"].summary`)
Permissions: "The caller must be a Fabric administrator." (`paths["/v1/admin/domains"]["post"].description`)
Required Delegated Scopes: Tenant.ReadWrite.All. (`paths["/v1/admin/domains"]["post"].description`)
Limitations: "Maximum 25 requests per minute per principal." (`paths["/v1/admin/domains"]["post"].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/admin/domains/create-domain

Note: this released operation takes no `preview` query parameter, as its spec copy and contract agree; the preview edition at the same path is fabric/65, which Microsoft no longer publishes.
Interface: `POST https://api.fabric.microsoft.com/v1/admin/domains`.
Request Body (`CreateDomainRequest`): displayName (required, max 40 chars), description (optional, max 256 chars), parentDomainId (optional, to create a subdomain).
Response 201 Created `Domain` object: id, displayName, description, parentDomainId.

## Upstream change

The spec copy was brought to `admin/swagger.json` paths["/domains"].post in https://github.com/microsoft/fabric-rest-api-specs.git at commit `3f8600f9cbe3105b91015db31a6cd96915eeebd4`, committed 2026-11-10 by tools/update-operations.

Contract members and keys that changed (+ added, - removed):

- `query_parameters`
