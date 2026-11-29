---
plane: PowerBI
spotultra_id: "17"
operation_id: Dashboards_GetDashboardsAsAdmin
capability: tenant-inventory-audit/admin-dashboards/list
method: GET
path: /v1.0/myorg/admin/dashboards
host: api.powerbi.com
is_write: false
document: evidence
---

# PowerBI 17 — Dashboards_GetDashboardsAsAdmin

## Spec source

`tools/sources/authoring/tenant-inventory-audit/actions/admin-dashboards.json` — the operation located by `"x-spotultra-spotultra-id": "17"` on the PowerBI plane.

## Documentation sources

### `tools/sources/authoring/tenant-inventory-audit/actions/admin-dashboards.json` (spec record)

Returns a list of dashboards for the organization. (`paths["/v1.0/myorg/admin/dashboards"]["get"].summary`)
Permissions: the user must be a Fabric administrator or authenticate using a service principal. Delegated permissions are supported. (`paths["/v1.0/myorg/admin/dashboards"]["get"].description`)
Required Scope: Tenant.Read.All or Tenant.ReadWrite.All. Relevant only when authenticating via a standard delegated admin access token; must not be present when authentication via a service principal is used. (`paths["/v1.0/myorg/admin/dashboards"]["get"].description`)
Limitations: maximum 50 requests per hour or 5 requests per minute, per tenant. (`paths["/v1.0/myorg/admin/dashboards"]["get"].description`)

### https://learn.microsoft.com/en-us/rest/api/power-bi/admin/dashboards-get-dashboards-as-admin

When running under service principal authentication, an app must not have any admin-consent required permissions for Power BI set on it in the Azure portal.
Interface: `GET https://api.powerbi.com/v1.0/myorg/admin/dashboards`, with optional parameters `$expand`, `$filter`, `$top`, `$skip`.
`$expand` accepts a comma-separated list of data types expanded inline in the response; supports `tiles`.
`$filter` returns a subset of results based on an OData filter condition. `$top` returns only the first n results. `$skip` skips the first n results.
Response `AdminDashboards` (OData wrapper) contains `@odata.context` and `value` (array of `AdminDashboard`).
`AdminDashboard` fields: `id`, `displayName`, `isReadOnly`, `appId` (returned only if the dashboard belongs to an app), `webUrl`, `embedUrl`, `workspaceId` (returned only in GetDashboardsAsAdmin), `tiles` (AdminTile[], the tiles that belong to the dashboard).
Sample response includes `id`, `displayName`, `embedUrl`, `isReadOnly`, and `workspaceId` fields for a dashboard.
