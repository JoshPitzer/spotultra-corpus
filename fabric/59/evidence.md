---
plane: Fabric
spotultra_id: "59"
operation_id: Domains_UpdateDomain
capability: domains/domains/update
method: PATCH
path: /v1/admin/domains/{domainId}
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 59 — Domains_UpdateDomain

## Spec source

`tools/sources/authoring/domains/actions/domains.json` — the operation located by `"x-spotultra-spotultra-id": "59"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/domains/actions/domains.json` (spec record)

Summary: "Updates the specified domain info." (`paths["/v1/admin/domains/{domainId}"]["patch"].summary`)
Permissions: "The caller must be a Fabric administrator." (`paths["/v1/admin/domains/{domainId}"]["patch"].description`)
Required Delegated Scopes: Tenant.ReadWrite.All. (`paths["/v1/admin/domains/{domainId}"]["patch"].description`)
Limitations: "Maximum 25 requests per minute per principal." (`paths["/v1/admin/domains/{domainId}"]["patch"].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/admin/domains/update-domain

Note: this released operation takes no `preview` query parameter, as its spec copy and contract agree; the preview edition at the same path is fabric/61, which Microsoft no longer publishes.
Interface: `PATCH https://api.fabric.microsoft.com/v1/admin/domains/{domainId}`.
Request Body (`UpdateDomainRequest`): defaultLabelId (optional; set to the empty UUID to clear it), description (max 256 chars), displayName (max 40 chars).
Response 200 OK `Domain` object: id, displayName, description, parentDomainId, defaultLabelId.

## Upstream change

The spec copy was brought to `admin/swagger.json` paths["/domains/{domainId}"].patch in https://github.com/microsoft/fabric-rest-api-specs.git at commit `3f8600f9cbe3105b91015db31a6cd96915eeebd4`, committed 2026-11-10 by tools/update-operations.

Contract members and keys that changed (+ added, - removed):

- `query_parameters`
