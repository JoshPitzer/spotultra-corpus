---
plane: PowerBI
spotultra_id: "7"
operation_id: Apps_GetAppsAsAdmin
capability: tenant-inventory-audit/admin-apps/list
method: GET
path: /v1.0/myorg/admin/apps
host: api.powerbi.com
is_write: false
document: evidence
---

# PowerBI 7 — Apps_GetAppsAsAdmin

## Spec source

`tools/sources/authoring/tenant-inventory-audit/actions/admin-apps.json` — the operation located by `"x-spotultra-spotultra-id": "7"` on the PowerBI plane.

## Documentation sources

### `tools/sources/authoring/tenant-inventory-audit/actions/admin-apps.json` (spec record)

Required Scope: Tenant.Read.All or Tenant.ReadWrite.All. Relevant only when authenticating via a standard delegated admin access token; must not be present when authentication via a service principal is used. (`paths["/v1.0/myorg/admin/apps"]["get"].description`)
Limitations: maximum 200 requests per hour. (`paths["/v1.0/myorg/admin/apps"]["get"].description`)

### https://learn.microsoft.com/en-us/rest/api/power-bi/admin/apps-get-apps-as-admin

Returns a list of apps in the organization. The query parameter `$top` is required.
Permissions: the user must be a Fabric administrator or authenticate using a service principal; delegated permissions are supported. When running under service principal authentication, an app must not have any admin-consent required permissions for Power BI set on it in the Azure portal.
Interface: `GET https://api.powerbi.com/v1.0/myorg/admin/apps?$top={$top}`, with an optional `$skip` query parameter to skip a number of entries. `$top` (minimum 1) is required and specifies the requested number of apps; `$skip` (minimum 1) is optional and specifies the number of entries to skip.
Response `AdminApps` (an OData response wrapper) contains `@odata.context` and `value` (array of `AdminApp`).
Each `AdminApp` carries `id`, `name`, `description`, `lastUpdate`, `publishedBy`, and `workspaceId` (the workspace associated with the app).
Sample response shows a `value` array of installed apps, each with `id` (uuid), `description`, `name` and `publishedBy` (strings), and `lastUpdate` (date-time).
