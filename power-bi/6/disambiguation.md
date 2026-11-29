---
plane: PowerBI
spotultra_id: "6"
operation_id: Admin_GetActivityEvents
capability: tenant-inventory-audit/tenant-audit-reads/activity-events
method: GET
path: /v1.0/myorg/admin/activityevents
host: api.powerbi.com
is_write: false
document: disambiguation
---

# PowerBI 6 — Admin_GetActivityEvents

## Commonly confused with

### Fabric 14 — Catalog_Search

This searches OneLake catalog metadata across workspaces the caller can access, an entirely different capability from tenant-wide audit-log events.

Choose Fabric 14 when: the goal is to discover Fabric items by name or description across workspaces the caller is authorized to see.
Choose this operation when: the goal is to see a tenant-wide record of user activity events, such as who viewed a report and when.

### PowerBI 42 — Imports_GetImportsAsAdmin

This lists file/dataset import operations for the organization, not user activity audit events.

Choose PowerBI 42 when: the goal is to see the status and results of import operations across the tenant.
Choose this operation when: the goal is to see a record of user activity events, not import operations.

### PowerBI 59 — WidelySharedArtifacts_LinksSharedToWholeOrganization

This lists reports shared via organization-wide links, not activity events.

Choose PowerBI 59 when: the goal is to see which reports are exposed to the whole organization through sharing links.
Choose this operation when: the goal is to see a record of user activity events, not a list of widely-shared reports.

### PowerBI 60 — WidelySharedArtifacts_PublishedToWeb

This lists items published to the public web, not activity events.

Choose PowerBI 60 when: the goal is to see which items have been published to the public web.
Choose this operation when: the goal is to see a record of user activity events, not a list of web-published items.
