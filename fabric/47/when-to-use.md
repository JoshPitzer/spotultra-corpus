---
plane: Fabric
spotultra_id: "47"
operation_id: Domains_GetDomain
capability: domains/domains/get
method: GET
path: /v1/domains/{domainId}
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 47 — Domains_GetDomain

## Use this when

- I have a domain ID and want its display name and description.
- I want to check whether a domain is a subdomain of another domain.
- I'm building a UI that shows details for one domain a user selected.
- I want to confirm a domain still exists before referencing it.
