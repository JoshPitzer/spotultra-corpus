---
plane: PowerBI
spotultra_id: "30"
operation_id: Groups_UpdateGroupAsAdmin
capability: tenant-inventory-audit/admin-groups/update
method: PATCH
path: /v1.0/myorg/admin/groups/{groupId}
host: api.powerbi.com
is_write: true
document: evidence
---

# PowerBI 30 — Groups_UpdateGroupAsAdmin

## Spec source

`tools/sources/authoring/tenant-inventory-audit/actions/admin-groups.json` — the operation located by `"x-spotultra-spotultra-id": "30"` on the PowerBI plane.

## Documentation sources

### `tools/sources/authoring/tenant-inventory-audit/actions/admin-groups.json` (spec record)

Permissions: the user must be a Fabric administrator. (`paths["/v1.0/myorg/admin/groups/{groupId}"]["patch"].description`)
Required Scope: Tenant.ReadWrite.All. (`paths["/v1.0/myorg/admin/groups/{groupId}"]["patch"].description`)
Limitations: maximum 200 requests per hour; for Shared capacities, only the name and description can be updated; for Premium capacities, only the name, description, defaultDatasetStorageFormat, and Log Analytics workspace can be updated; the name must be unique inside an organization. (`paths["/v1.0/myorg/admin/groups/{groupId}"]["patch"].description`)

### https://learn.microsoft.com/en-us/rest/api/power-bi/admin/groups-update-group-as-admin

Updates the properties of the specified workspace. To unassign a Log Analytics workspace, explicitly set the value to null.
The `groupId` path parameter (a UUID) identifies the workspace to update.
The request body accepts the workspace's updatable properties, including `name`, `description`, `defaultDatasetStorageFormat`, `logAnalyticsWorkspace`, `isReadOnly`, `capacityId`, and others; the response is 200 OK with no body.
Sample requests in the docs show: assigning a Log Analytics workspace by supplying `subscriptionId`, `resourceGroup`, and `resourceName`; unassigning one by setting `logAnalyticsWorkspace` to `null`; and updating `name`, `description`, and `defaultDatasetStorageFormat` together.
