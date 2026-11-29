---
plane: Fabric
spotultra_id: "44"
operation_id: Domains_ListDomains
capability: domains/domains/list
method: GET
path: /v1/domains
host: api.fabric.microsoft.com
is_write: false
document: evidence
---

# Fabric 44 — Domains_ListDomains

## Spec source

`tools/sources/authoring/domains/actions/domains.json` — the operation located by `"x-spotultra-spotultra-id": "44"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/domains/actions/domains.json` (spec record)

Summary: "Returns a list of all the tenant's domains." (`paths["/v1/domains"]["get"].summary`)
Required Delegated Scopes: Domain.Read.All (`paths["/v1/domains"]["get"].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/core/domains/list-domains

Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `GET https://api.fabric.microsoft.com/v1/domains`, with optional `continuationToken` query parameter.
Response 200 OK returns a `Domains` object: `value` (array of `Domain`: id, displayName, description, parentDomainId), plus `continuationToken` and `continuationUri` when more results remain.
429 Too Many Requests is returned with a `Retry-After` header if the service rate limit is exceeded; no other rate limit is documented for this operation.
