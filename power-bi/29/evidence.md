---
plane: PowerBI
spotultra_id: "29"
operation_id: Groups_GetGroupAsAdmin
capability: tenant-inventory-audit/admin-groups/get
method: GET
path: /v1.0/myorg/admin/groups/{groupId}
host: api.powerbi.com
is_write: false
document: evidence
---

# PowerBI 29 — Groups_GetGroupAsAdmin

## Spec source

`tools/sources/authoring/tenant-inventory-audit/actions/admin-groups.json` — the operation located by `"x-spotultra-spotultra-id": "29"` on the PowerBI plane.

## Documentation sources

### `tools/sources/authoring/tenant-inventory-audit/actions/admin-groups.json` (spec record)

Returns a workspace for the organization. (`paths["/v1.0/myorg/admin/groups/{groupId}"]["get"].summary`)
Permissions: the user must be a Fabric administrator or authenticate using a service principal; delegated permissions are supported. (`paths["/v1.0/myorg/admin/groups/{groupId}"]["get"].description`)
Required Scope: Tenant.Read.All or Tenant.ReadWrite.All. (`paths["/v1.0/myorg/admin/groups/{groupId}"]["get"].description`)
Limitations: maximum 200 requests per hour. (`paths["/v1.0/myorg/admin/groups/{groupId}"]["get"].description`)

### https://learn.microsoft.com/en-us/rest/api/power-bi/admin/groups-get-group-as-admin

The `groupId` path parameter (a UUID) identifies the workspace to retrieve.
The optional `$expand` parameter accepts a comma-separated list of `users`, `reports`, `dashboards`, `datasets`, `dataflows`, and `workbooks` to inline that related data.
The sample response shows a single workspace object with fields such as `id`, `isReadOnly`, `isOnDedicatedCapacity`, `capacityId`, `defaultDatasetStorageFormat`, `name`, `description`, `type`, and `state`, plus `users` when expanded.
The `logAnalyticsWorkspace` field is documented as returned only when retrieving a single group, distinguishing this single-workspace get from the tenant-wide list.
