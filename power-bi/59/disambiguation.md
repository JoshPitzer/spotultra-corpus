---
plane: PowerBI
spotultra_id: "59"
operation_id: WidelySharedArtifacts_LinksSharedToWholeOrganization
capability: tenant-inventory-audit/tenant-audit-reads/widely-shared-links
method: GET
path: /v1.0/myorg/admin/widelySharedArtifacts/linksSharedToWholeOrganization
host: api.powerbi.com
is_write: false
document: disambiguation
---

# PowerBI 59 — WidelySharedArtifacts_LinksSharedToWholeOrganization

## Commonly confused with

### PowerBI 6 — Admin_GetActivityEvents

This lists audit-log activity events, not widely-shared links.

Choose PowerBI 6 when: the goal is to see a tenant-wide record of user activity events, such as who viewed a report and when.
Choose this operation when: the goal is to see which reports are shared with the whole organization through links.

### Fabric 14 — Catalog_Search

This searches OneLake catalog metadata (caller-scoped), not a report on widely-shared links.

Choose Fabric 14 when: the goal is to discover a Fabric item by name or description, scoped to what the caller can access.
Choose this operation when: the goal is to see which reports are shared with the whole organization through links.

### PowerBI 42 — Imports_GetImportsAsAdmin

This lists import operations, not widely-shared links.

Choose PowerBI 42 when: the goal is to see the tenant's history of file and dataset import operations.
Choose this operation when: the goal is to see which reports are shared with the whole organization through links.

### PowerBI 60 — WidelySharedArtifacts_PublishedToWeb

This lists items published to the public web specifically, a different widely-shared exposure than organization-wide links.

Choose PowerBI 60 when: the goal is to see which items have been published to the public web, accessible to anyone with the URL, not only the organization.
Choose this operation when: the goal is to see which reports have been shared internally with the whole organization via a sharing link.
