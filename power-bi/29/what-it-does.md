---
plane: PowerBI
spotultra_id: "29"
operation_id: Groups_GetGroupAsAdmin
capability: tenant-inventory-audit/admin-groups/get
method: GET
path: /v1.0/myorg/admin/groups/{groupId}
host: api.powerbi.com
is_write: false
document: what-it-does
---

# PowerBI 29 — Groups_GetGroupAsAdmin

## Operation

GET `/v1.0/myorg/admin/groups/{groupId}` — PowerBI plane, `api.powerbi.com`.

## What it does

This operation returns a single workspace for the organization, identified by its `groupId`, as an administrator. Rather than returning every workspace in the tenant, it targets one workspace whose ID is already known and returns that workspace's current properties. Microsoft documents these fields as deprecated: `users` in the response (documented as empty and to be removed, though Microsoft's examples return it filled; use power-bi/39 (`Groups_GetGroupUsersAsAdmin`) or power-bi/61 (`WorkspaceInfo_PostWorkspaceInfo`) instead); `reports[].users` in the response (documented as empty and to be removed; use power-bi/53 (`Reports_GetReportUsersAsAdmin`) or power-bi/61 (`WorkspaceInfo_PostWorkspaceInfo`) instead); `reports[].subscriptions`, `dashboards[].subscriptions` in the response (documented as empty and to be removed; use power-bi/52 (`Reports_GetReportSubscriptionsAsAdmin`) instead); `reports[].subscriptions[].users`, `dashboards[].subscriptions[].users` in the response (to be removed in an upcoming release; use power-bi/52 (`Reports_GetReportSubscriptionsAsAdmin`) or power-bi/18 (`Dashboards_GetDashboardSubscriptionsAsAdmin`) instead); `dashboards[].users` in the response (documented as empty and to be removed; use power-bi/20 (`Dashboards_GetDashboardUsersAsAdmin`) or power-bi/61 (`WorkspaceInfo_PostWorkspaceInfo`) instead); `datasets[].users` in the response (documented as empty and to be removed; use power-bi/27 (`Datasets_GetDatasetUsersAsAdmin`) or power-bi/61 (`WorkspaceInfo_PostWorkspaceInfo`) instead); `dataflows[].users` in the response (documented as empty and to be removed; use power-bi/24 (`Dataflows_GetDataflowUsersAsAdmin`) or power-bi/61 (`WorkspaceInfo_PostWorkspaceInfo`) instead).

An optional `$expand` parameter accepts a comma-separated list of `users`, `reports`, `dashboards`, `datasets`, `dataflows`, or `workbooks`, which inlines that related content directly into the response for this one workspace, avoiding separate calls to retrieve each artifact type.

## What it returns or changes

The response is a single workspace object with fields such as `id`, `name`, `isReadOnly`, `isOnDedicatedCapacity`, `capacityId`, `defaultDatasetStorageFormat`, `description`, `type`, and `state`. The `logAnalyticsWorkspace` field, which carries any assigned Log Analytics workspace, appears only in a single-group lookup like this one and is left out of the tenant-wide list. When `$expand` is used, the requested related entities are included inline. This is a read: it changes no tenant state.

## Who can call it and at what scope

This is a PowerBI tenant-admin operation, under the `/admin/` path. The workspace targeted is identified by the caller through `groupId`, but the authorization to read it is tenant-wide administrative authority, not membership in that workspace — the caller need not belong to the workspace being read. The caller must be a Fabric administrator, or authenticate using a service principal; delegated permissions are supported. The required delegated scope is Tenant.Read.All or Tenant.ReadWrite.All.

## Limitations

Maximum 200 requests per hour.
