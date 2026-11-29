---
plane: PowerBI
spotultra_id: "60"
operation_id: WidelySharedArtifacts_PublishedToWeb
capability: tenant-inventory-audit/tenant-audit-reads/published-to-web
method: GET
path: /v1.0/myorg/admin/widelySharedArtifacts/publishedToWeb
host: api.powerbi.com
is_write: false
document: disambiguation
---

# PowerBI 60 — WidelySharedArtifacts_PublishedToWeb

## Commonly confused with

### PowerBI 6 — Admin_GetActivityEvents

This lists audit-log activity events, not web-published items.

Choose PowerBI 6 when: the goal is to see a tenant-wide record of user activity events, such as who viewed a report and when.
Choose this operation when: the goal is to see which items are published to the public web.

### Fabric 14 — Catalog_Search

This searches OneLake catalog metadata (caller-scoped), not a report on web-published items.

Choose Fabric 14 when: the goal is to discover a Fabric item by name or description, scoped to what the caller can access.
Choose this operation when: the goal is to see which items are published to the public web.

### PowerBI 42 — Imports_GetImportsAsAdmin

This lists import operations, not web-published items.

Choose PowerBI 42 when: the goal is to see the tenant's history of file and dataset import operations.
Choose this operation when: the goal is to see which items are published to the public web.

### PowerBI 59 — WidelySharedArtifacts_LinksSharedToWholeOrganization

This lists items shared via organization-wide links specifically, a different widely-shared exposure than public web publishing.

Choose PowerBI 59 when: the goal is to see which reports have been shared internally with the whole organization via a sharing link.
Choose this operation when: the goal is to see which items have been published to the public web, accessible to anyone with the URL.
