---
plane: PowerBI
spotultra_id: "17"
operation_id: Dashboards_GetDashboardsAsAdmin
capability: tenant-inventory-audit/admin-dashboards/list
method: GET
path: /v1.0/myorg/admin/dashboards
host: api.powerbi.com
is_write: false
document: when-to-use
---

# PowerBI 17 — Dashboards_GetDashboardsAsAdmin

## Use this when

- You're a tenant administrator and need a complete inventory of every dashboard across the whole organization, not just the ones you personally have access to.
- You want each dashboard returned together with its tiles in one call, using the `$expand=tiles` option, to audit dashboard content tenant-wide.
- You need to page through a very large tenant-wide dashboard list using `$top` and `$skip`.
- You want to narrow the tenant-wide dashboard list to a subset using an OData `$filter` condition, for example by workspace.
- You're compiling a governance or licensing report that needs each dashboard's workspace ID, display name, and read-only status across the tenant.
- You need to identify which dashboards in the tenant belong to an app, using the `appId` field that's only populated for app-owned dashboards.
