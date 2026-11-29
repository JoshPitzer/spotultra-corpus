---
plane: Fabric
spotultra_id: "14"
operation_id: Catalog_Search
capability: tenant-inventory-audit/tenant-audit-reads/catalog-search
method: POST
path: /v1/catalog/search
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 14 — Catalog_Search

## Commonly confused with

### PowerBI 6 — Admin_GetActivityEvents

This is a tenant-wide admin audit-log report of user activity events, an entirely different capability and scope from this caller-scoped catalog search.

Choose PowerBI 6 when: the goal is a tenant admin's record of user activity events across the organization.
Choose this operation when: the goal is to discover a Fabric item by name or description, scoped to what the calling principal can access.

### PowerBI 42 — Imports_GetImportsAsAdmin

This is a tenant-wide admin listing of import operations, not a catalog search.

Choose PowerBI 42 when: the goal is to see the status of import operations across the tenant.
Choose this operation when: the goal is to discover a Fabric item by name or description.

### PowerBI 59 — WidelySharedArtifacts_LinksSharedToWholeOrganization

This is a tenant-wide admin listing of widely-shared links, not a catalog search.

Choose PowerBI 59 when: the goal is to see which reports are shared with the whole organization through links.
Choose this operation when: the goal is to discover a Fabric item by name or description.

### PowerBI 60 — WidelySharedArtifacts_PublishedToWeb

This is a tenant-wide admin listing of web-published items, not a catalog search.

Choose PowerBI 60 when: the goal is to see which items have been published to the public web.
Choose this operation when: the goal is to discover a Fabric item by name or description.
