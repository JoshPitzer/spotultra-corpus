---
plane: PowerBI
spotultra_id: "31"
operation_id: Dashboards_GetDashboardsInGroupAsAdmin
capability: tenant-inventory-audit/admin-group-contents/dashboards
method: GET
path: /v1.0/myorg/admin/groups/{groupId}/dashboards
host: api.powerbi.com
is_write: false
document: evidence
---

# PowerBI 31 — Dashboards_GetDashboardsInGroupAsAdmin

## Spec source

`tools/sources/authoring/tenant-inventory-audit/actions/admin-group-contents.json` — the operation located by `"x-spotultra-spotultra-id": "31"` on the PowerBI plane.

## Documentation sources

### `tools/sources/authoring/tenant-inventory-audit/actions/admin-group-contents.json` (spec record)

"Returns a list of dashboards from the specified workspace." (`paths["/v1.0/myorg/admin/groups/{groupId}/dashboards"]["get"].summary`)
Permissions: "The user must be a Fabric administrator or authenticate using a service principal." (`paths["/v1.0/myorg/admin/groups/{groupId}/dashboards"]["get"].description`) "Delegated permissions are supported." (`paths["/v1.0/myorg/admin/groups/{groupId}/dashboards"]["get"].description`)
"When running under service prinicipal authentication, an app must not have any admin-consent required premissions for Power BI set on it in the Azure portal." (`paths["/v1.0/myorg/admin/groups/{groupId}/dashboards"]["get"].description`)
Required Scope: "Tenant.Read.All or Tenant.ReadWrite.All" (`paths["/v1.0/myorg/admin/groups/{groupId}/dashboards"]["get"].description`) — "Relevant only when authenticating via a standard delegated admin access token. Must not be present when authentication via a service principal is used." (`paths["/v1.0/myorg/admin/groups/{groupId}/dashboards"]["get"].description`)
Limitations: "Maximum 200 requests per hour." (`paths["/v1.0/myorg/admin/groups/{groupId}/dashboards"]["get"].description`)

### https://learn.microsoft.com/en-us/rest/api/power-bi/admin/dashboards-get-dashboards-in-group-as-admin

Request: `GET https://api.powerbi.com/v1.0/myorg/admin/groups/{groupId}/dashboards`, with optional `$filter`, `$top`, `$skip` query parameters.
Response schema `AdminDashboards` wraps a `value` array of `AdminDashboard` objects, each carrying fields such as `id`, `displayName`, `isReadOnly`, `appId`, `webUrl`, `embedUrl`, `workspaceId`, and a `tiles` array of `AdminTile` objects (tile `id`, `title`, `reportId`, `datasetId`, `rowSpan`, `colSpan`, `embedUrl`, `embedData`).
The `users` and `subscriptions` properties on the dashboard object are documented as "(Empty value)"/"(Empty Value)" and slated for removal from the payload; the documentation points instead to the dedicated Get Dashboard Users as Admin and Get Report Subscriptions as Admin calls for that information.
