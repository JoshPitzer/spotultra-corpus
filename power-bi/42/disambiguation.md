---
plane: PowerBI
spotultra_id: "42"
operation_id: Imports_GetImportsAsAdmin
capability: tenant-inventory-audit/tenant-audit-reads/list-imports
method: GET
path: /v1.0/myorg/admin/imports
host: api.powerbi.com
is_write: false
document: disambiguation
---

# PowerBI 42 — Imports_GetImportsAsAdmin

## Commonly confused with

### PowerBI 6 — Admin_GetActivityEvents

This lists audit-log activity events, not import operations.

Choose PowerBI 6 when: the goal is to see a tenant-wide record of user activity events, such as who viewed a report and when.
Choose this operation when: the goal is to see the tenant's history of file and dataset import operations.

### Fabric 14 — Catalog_Search

This searches OneLake catalog metadata (caller-scoped), not a tenant-wide import listing.

Choose Fabric 14 when: the goal is to discover a Fabric item by name or description, scoped to what the caller can access.
Choose this operation when: the goal is to see the tenant's history of import operations and their outcomes.

### PowerBI 59 — WidelySharedArtifacts_LinksSharedToWholeOrganization

This lists widely-shared links, not import operations.

Choose PowerBI 59 when: the goal is to see which reports are shared with the whole organization through links.
Choose this operation when: the goal is to see the tenant's history of import operations.

### PowerBI 60 — WidelySharedArtifacts_PublishedToWeb

This lists web-published items, not import operations.

Choose PowerBI 60 when: the goal is to see which items have been published to the public web.
Choose this operation when: the goal is to see the tenant's history of import operations.
