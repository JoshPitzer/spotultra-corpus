---
plane: PowerBI
spotultra_id: "30"
operation_id: Groups_UpdateGroupAsAdmin
capability: tenant-inventory-audit/admin-groups/update
method: PATCH
path: /v1.0/myorg/admin/groups/{groupId}
host: api.powerbi.com
is_write: true
document: what-it-does
---

# PowerBI 30 — Groups_UpdateGroupAsAdmin

## Operation

PATCH `/v1.0/myorg/admin/groups/{groupId}` — PowerBI plane, `api.powerbi.com`.

## What it does

This operation updates the properties of a specified workspace, identified by `groupId`, as a tenant administrator. It is a write: unlike the corresponding get operations, it changes the workspace's stored properties rather than only reading them. To unassign a Log Analytics workspace from the workspace, the caller explicitly sets the `logAnalyticsWorkspace` value to null in the request body rather than omitting it. Microsoft documents these fields as deprecated: `users`, `reports[].users`, `reports[].subscriptions`, `dashboards[].users`, `dashboards[].subscriptions`, `datasets[].users`, `dataflows[].users` in the request body (documented as empty and to be removed from the response, and only the name, description, `defaultDatasetStorageFormat` and Log Analytics workspace can be updated); `reports[].subscriptions[].users`, `dashboards[].subscriptions[].users` in the request body (to be removed from the response in an upcoming release, and only the name, description, `defaultDatasetStorageFormat` and Log Analytics workspace can be updated).

Which properties can actually be changed depends on the workspace's capacity type: for workspaces on Shared capacities, only the name and description can be updated; for workspaces on Premium capacities, the name, description, `defaultDatasetStorageFormat`, and the Log Analytics workspace assignment can all be updated. The workspace name must be unique across the organization.

## What it returns or changes

This call changes the target workspace's stored properties in the tenant — its name, description, default dataset storage format, and/or its assigned Log Analytics workspace, subject to the capacity-type restrictions above. To assign a Log Analytics workspace, the request body's `logAnalyticsWorkspace` object supplies `subscriptionId`, `resourceGroup`, and `resourceName`; to remove the assignment, `logAnalyticsWorkspace` is set to null. A successful call returns 200 OK with no response body.

## Who can call it and at what scope

This is a PowerBI tenant-admin operation, under the `/admin/` path. It acts on any workspace in the tenant identified by `groupId`, regardless of the caller's own membership in that workspace — the authority to change it comes from tenant administrative rights, not from workspace membership. The user must be a Fabric administrator. The required delegated scope is Tenant.ReadWrite.All. The documentation does not describe service-principal authentication for this specific operation, unlike the sibling read operations in this action file.

## Limitations

Maximum 200 requests per hour. For Shared capacities, only the name and description can be updated. For Premium capacities, only the name, description, `defaultDatasetStorageFormat`, and the Log Analytics workspace can be updated. The workspace name must be unique inside the organization.
