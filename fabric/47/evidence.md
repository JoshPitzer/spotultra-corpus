---
plane: Fabric
spotultra_id: "47"
operation_id: Domains_GetDomain
capability: domains/domains/get
method: GET
path: /v1/domains/{domainId}
host: api.fabric.microsoft.com
is_write: false
document: evidence
---

# Fabric 47 — Domains_GetDomain

## Spec source

`tools/sources/authoring/domains/actions/domains.json` — the operation located by `"x-spotultra-spotultra-id": "47"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/domains/actions/domains.json` (spec record)

Summary: "Returns specified domain information." (`paths["/v1/domains/{domainId}"]["get"].summary`)
Required Delegated Scopes: Domain.Read.All (`paths["/v1/domains/{domainId}"]["get"].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/core/domains/get-domain

Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `GET https://api.fabric.microsoft.com/v1/domains/{domainId}`.
Response 200 OK returns a `Domain` object: id, displayName, description, parentDomainId.
