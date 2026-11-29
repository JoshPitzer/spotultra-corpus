---
plane: PowerBI
spotultra_id: "28"
operation_id: Groups_GetGroupsAsAdmin
capability: tenant-inventory-audit/admin-groups/list
method: GET
path: /v1.0/myorg/admin/groups
host: api.powerbi.com
is_write: false
document: evidence
---

# PowerBI 28 — Groups_GetGroupsAsAdmin

## Spec source

`tools/sources/authoring/tenant-inventory-audit/actions/admin-groups.json` — the operation located by `"x-spotultra-spotultra-id": "28"` on the PowerBI plane.

## Documentation sources

### `tools/sources/authoring/tenant-inventory-audit/actions/admin-groups.json` (spec record)

Returns a list of workspaces for the organization. (`paths["/v1.0/myorg/admin/groups"]["get"].summary`)
Permissions: the user must be a Fabric administrator or authenticate using a service principal; delegated permissions are supported. (`paths["/v1.0/myorg/admin/groups"]["get"].description`)

### https://learn.microsoft.com/en-us/rest/api/power-bi/admin/groups-get-groups-as-admin

When running under service principal authentication, an app must not have any admin-consent required permissions for Power BI set on it in the Azure portal.
Required Scope: Tenant.Read.All or Tenant.ReadWrite.All, relevant only when authenticating via a standard delegated admin access token, and must not be present when authentication via a service principal is used.
Limitations: maximum 50 requests per hour or 15 requests per minute, per tenant; the call also times out after 30 seconds to prevent adverse effect on the Power BI service.
The `$top` parameter is required and must be in the range 1-5000; `$skip` pairs with `$top` to page beyond the first 5000 results.
The `$expand` parameter accepts a comma-separated list — `users`, `reports`, `dashboards`, `datasets`, `dataflows`, `workbooks` — to inline that related data per workspace.
The `$filter` parameter (optional string) accepts an OData filter condition, illustrated in the docs by an example that filters on the workspace `state` member to find deleted workspaces.
Sample responses show workspace fields including `id`, `name`, `isReadOnly`, `isOnDedicatedCapacity`, `capacityId`, `description`, `type`, `state`, and `hasWorkspaceLevelSettings`.
