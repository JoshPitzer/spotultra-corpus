---
plane: Fabric
spotultra_id: "58"
operation_id: Domains_GetDomain
capability: domains/domains/get
method: GET
path: /v1/admin/domains/{domainId}
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 58 — Domains_GetDomain

## Commonly confused with

### Fabric 44 — Domains_ListDomains

This operation retrieves a single domain by ID (GET); sibling Fabric 44 instead lists all domains (GET).

Choose Fabric 44 when: you need to see the list of domains visible to you as the calling identity, without administrator rights.
Choose this operation when: you need to look up one domain's details tenant-wide as a Fabric administrator, using the current release API.

### Fabric 46 — Domains_DeleteDomain

This operation retrieves a single domain by ID (GET); sibling Fabric 46 instead deletes a domain by ID (DELETE).

Choose Fabric 46 when: you need to permanently delete a specific domain by its ID.
Choose this operation when: you need to look up one domain's details tenant-wide as a Fabric administrator, using the current release API.

### Fabric 47 — Domains_GetDomain

Both operations share the `get` capability; this operation is the Fabric-administrator, tenant-wide call (`/v1/admin/domains/{domainId}`), while sibling Fabric 47 is the standard, caller's-own-visibility call (`/v1/domains/{domainId}`).

Choose Fabric 47 when: you need to look up one domain's details using your own, standard visibility.
Choose this operation when: you need to look up one domain's details tenant-wide as a Fabric administrator, using the current release API.

### Fabric 59 — Domains_UpdateDomain

This operation retrieves a single domain by ID (GET); sibling Fabric 59 instead updates an existing domain (PATCH).

Choose Fabric 59 when: you need to update a domain's display name, description, or default sensitivity label tenant-wide as a Fabric administrator, using the current release API.
Choose this operation when: you need to look up one domain's details tenant-wide as a Fabric administrator, using the current release API.

### Fabric 60 — Domains_Get_Domain_(preview)

Both operations are Fabric-administrator, tenant-wide `get` calls at the same admin path; they differ only by API maturity — this operation is the released (GA) call, sent without any `preview` parameter, while sibling Fabric 60 is the older preview version (`preview=true`) of the same call, which Microsoft no longer publishes.

Choose Fabric 60 when: you need to look up one domain's details tenant-wide as a Fabric administrator, including the contributorsScope field, via the preview API.
Choose this operation when: you need to look up one domain's details tenant-wide as a Fabric administrator, using the current release API.

### Fabric 61 — Domains_Update_Domain_(preview)

This operation retrieves a single domain by ID (GET); sibling Fabric 61 instead updates an existing domain (PATCH).

Choose Fabric 61 when: you need to update a domain's contributors scope, name, or description tenant-wide as a Fabric administrator, via the preview API.
Choose this operation when: you need to look up one domain's details tenant-wide as a Fabric administrator, using the current release API.

### Fabric 62 — Domains_ListDomains

This operation retrieves a single domain by ID (GET); sibling Fabric 62 instead lists all domains (GET).

Choose Fabric 62 when: you need to list every domain in the tenant as a Fabric administrator, using the current release API.
Choose this operation when: you need to look up one domain's details tenant-wide as a Fabric administrator, using the current release API.

### Fabric 63 — Domains_CreateDomain

This operation retrieves a single domain by ID (GET); sibling Fabric 63 instead creates a new domain (POST).

Choose Fabric 63 when: you need to create a new domain or subdomain as a Fabric administrator, using the current release API.
Choose this operation when: you need to look up one domain's details tenant-wide as a Fabric administrator, using the current release API.

### Fabric 64 — Domains_List_Domains_(preview)

This operation retrieves a single domain by ID (GET); sibling Fabric 64 instead lists all domains (GET).

Choose Fabric 64 when: you need to list every domain in the tenant as a Fabric administrator, including each domain's contributorsScope field, via the preview API.
Choose this operation when: you need to look up one domain's details tenant-wide as a Fabric administrator, using the current release API.

### Fabric 65 — Domains_Create_Domain_(preview)

This operation retrieves a single domain by ID (GET); sibling Fabric 65 instead creates a new domain (POST).

Choose Fabric 65 when: you need to create a new domain or subdomain as a Fabric administrator and receive its contributorsScope in the response, via the preview API.
Choose this operation when: you need to look up one domain's details tenant-wide as a Fabric administrator, using the current release API.
