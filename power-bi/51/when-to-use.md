---
plane: PowerBI
spotultra_id: "51"
operation_id: Reports_GetReportsAsAdmin
capability: tenant-inventory-audit/admin-reports/list
method: GET
path: /v1.0/myorg/admin/reports
host: api.powerbi.com
is_write: false
document: when-to-use
---

# PowerBI 51 — Reports_GetReportsAsAdmin

## Use this when

- As a tenant administrator, you need a single inventory of every report across the whole organization, without going workspace by workspace.
- You are running a tenant-wide content audit and need report counts, names, and dataset associations across every workspace at once.
- You need to identify all paginated reports versus interactive Power BI reports across the entire tenant.
- You need to find app-published reports and their original report objects anywhere in the tenant, not just in one workspace.
- You are narrowing down or paging through the full tenant's reports using OData filtering, top, and skip parameters.
- You need creation and last-modified details for reports tenant-wide, for example to find stale or long-unmodified content across the organization.
