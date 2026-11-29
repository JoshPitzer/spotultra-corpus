---
plane: Fabric
spotultra_id: "59"
operation_id: Domains_UpdateDomain
capability: domains/domains/update
method: PATCH
path: /v1/admin/domains/{domainId}
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 59 — Domains_UpdateDomain

## Commonly confused with

### Fabric 44 — Domains_ListDomains

This operation updates an existing domain (PATCH); sibling Fabric 44 instead lists all domains (GET).

Choose Fabric 44 when: you need to see the list of domains visible to you as the calling identity, without administrator rights.
Choose this operation when: you need to update a domain's display name, description, or default sensitivity label tenant-wide as a Fabric administrator, using the current release API.

### Fabric 46 — Domains_DeleteDomain

This operation updates an existing domain (PATCH); sibling Fabric 46 instead deletes a domain by ID (DELETE).

Choose Fabric 46 when: you need to permanently delete a specific domain by its ID.
Choose this operation when: you need to update a domain's display name, description, or default sensitivity label tenant-wide as a Fabric administrator, using the current release API.

### Fabric 47 — Domains_GetDomain

This operation updates an existing domain (PATCH); sibling Fabric 47 instead retrieves a single domain by ID (GET).

Choose Fabric 47 when: you need to look up one domain's details using your own, standard visibility.
Choose this operation when: you need to update a domain's display name, description, or default sensitivity label tenant-wide as a Fabric administrator, using the current release API.

### Fabric 58 — Domains_GetDomain

This operation updates an existing domain (PATCH); sibling Fabric 58 instead retrieves a single domain by ID (GET).

Choose Fabric 58 when: you need to look up one domain's details tenant-wide as a Fabric administrator, using the current release API.
Choose this operation when: you need to update a domain's display name, description, or default sensitivity label tenant-wide as a Fabric administrator, using the current release API.

### Fabric 60 — Domains_Get_Domain_(preview)

This operation updates an existing domain (PATCH); sibling Fabric 60 instead retrieves a single domain by ID (GET).

Choose Fabric 60 when: you need to look up one domain's details tenant-wide as a Fabric administrator, including the contributorsScope field, via the preview API.
Choose this operation when: you need to update a domain's display name, description, or default sensitivity label tenant-wide as a Fabric administrator, using the current release API.

### Fabric 61 — Domains_Update_Domain_(preview)

Both operations are Fabric-administrator, tenant-wide `update` calls at the same admin path; they differ only by API maturity — this operation is the released (GA) call, sent without any `preview` parameter, while sibling Fabric 61 is the older preview version (`preview=true`) of the same call, which Microsoft no longer publishes.

Choose Fabric 61 when: you need to update a domain's contributors scope, name, or description tenant-wide as a Fabric administrator, via the preview API.
Choose this operation when: you need to update a domain's display name, description, or default sensitivity label tenant-wide as a Fabric administrator, using the current release API.

### Fabric 62 — Domains_ListDomains

This operation updates an existing domain (PATCH); sibling Fabric 62 instead lists all domains (GET).

Choose Fabric 62 when: you need to list every domain in the tenant as a Fabric administrator, using the current release API.
Choose this operation when: you need to update a domain's display name, description, or default sensitivity label tenant-wide as a Fabric administrator, using the current release API.

### Fabric 63 — Domains_CreateDomain

This operation updates an existing domain (PATCH); sibling Fabric 63 instead creates a new domain (POST).

Choose Fabric 63 when: you need to create a new domain or subdomain as a Fabric administrator, using the current release API.
Choose this operation when: you need to update a domain's display name, description, or default sensitivity label tenant-wide as a Fabric administrator, using the current release API.

### Fabric 64 — Domains_List_Domains_(preview)

This operation updates an existing domain (PATCH); sibling Fabric 64 instead lists all domains (GET).

Choose Fabric 64 when: you need to list every domain in the tenant as a Fabric administrator, including each domain's contributorsScope field, via the preview API.
Choose this operation when: you need to update a domain's display name, description, or default sensitivity label tenant-wide as a Fabric administrator, using the current release API.

### Fabric 65 — Domains_Create_Domain_(preview)

This operation updates an existing domain (PATCH); sibling Fabric 65 instead creates a new domain (POST).

Choose Fabric 65 when: you need to create a new domain or subdomain as a Fabric administrator and receive its contributorsScope in the response, via the preview API.
Choose this operation when: you need to update a domain's display name, description, or default sensitivity label tenant-wide as a Fabric administrator, using the current release API.
