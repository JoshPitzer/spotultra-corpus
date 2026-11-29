---
plane: Fabric
spotultra_id: "46"
operation_id: Domains_DeleteDomain
capability: domains/domains/delete
method: DELETE
path: /v1/admin/domains/{domainId}
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 46 — Domains_DeleteDomain

## Commonly confused with

### Fabric 44 — Domains_ListDomains

This operation deletes a domain by ID (DELETE); sibling Fabric 44 instead lists all domains (GET).

Choose Fabric 44 when: you need to see the list of domains visible to you as the calling identity, without administrator rights.
Choose this operation when: you need to permanently delete a specific domain by its ID.

### Fabric 47 — Domains_GetDomain

This operation deletes a domain by ID (DELETE); sibling Fabric 47 instead retrieves a single domain by ID (GET).

Choose Fabric 47 when: you need to look up one domain's details using your own, standard visibility.
Choose this operation when: you need to permanently delete a specific domain by its ID.

### Fabric 58 — Domains_GetDomain

This operation deletes a domain by ID (DELETE); sibling Fabric 58 instead retrieves a single domain by ID (GET).

Choose Fabric 58 when: you need to look up one domain's details tenant-wide as a Fabric administrator, using the current release API.
Choose this operation when: you need to permanently delete a specific domain by its ID.

### Fabric 59 — Domains_UpdateDomain

This operation deletes a domain by ID (DELETE); sibling Fabric 59 instead updates an existing domain (PATCH).

Choose Fabric 59 when: you need to update a domain's display name, description, or default sensitivity label tenant-wide as a Fabric administrator, using the current release API.
Choose this operation when: you need to permanently delete a specific domain by its ID.

### Fabric 60 — Domains_Get_Domain_(preview)

This operation deletes a domain by ID (DELETE); sibling Fabric 60 instead retrieves a single domain by ID (GET).

Choose Fabric 60 when: you need to look up one domain's details tenant-wide as a Fabric administrator, including the contributorsScope field, via the preview API.
Choose this operation when: you need to permanently delete a specific domain by its ID.

### Fabric 61 — Domains_Update_Domain_(preview)

This operation deletes a domain by ID (DELETE); sibling Fabric 61 instead updates an existing domain (PATCH).

Choose Fabric 61 when: you need to update a domain's contributors scope, name, or description tenant-wide as a Fabric administrator, via the preview API.
Choose this operation when: you need to permanently delete a specific domain by its ID.

### Fabric 62 — Domains_ListDomains

This operation deletes a domain by ID (DELETE); sibling Fabric 62 instead lists all domains (GET).

Choose Fabric 62 when: you need to list every domain in the tenant as a Fabric administrator, using the current release API.
Choose this operation when: you need to permanently delete a specific domain by its ID.

### Fabric 63 — Domains_CreateDomain

This operation deletes a domain by ID (DELETE); sibling Fabric 63 instead creates a new domain (POST).

Choose Fabric 63 when: you need to create a new domain or subdomain as a Fabric administrator, using the current release API.
Choose this operation when: you need to permanently delete a specific domain by its ID.

### Fabric 64 — Domains_List_Domains_(preview)

This operation deletes a domain by ID (DELETE); sibling Fabric 64 instead lists all domains (GET).

Choose Fabric 64 when: you need to list every domain in the tenant as a Fabric administrator, including each domain's contributorsScope field, via the preview API.
Choose this operation when: you need to permanently delete a specific domain by its ID.

### Fabric 65 — Domains_Create_Domain_(preview)

This operation deletes a domain by ID (DELETE); sibling Fabric 65 instead creates a new domain (POST).

Choose Fabric 65 when: you need to create a new domain or subdomain as a Fabric administrator and receive its contributorsScope in the response, via the preview API.
Choose this operation when: you need to permanently delete a specific domain by its ID.
