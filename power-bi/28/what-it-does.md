---
plane: PowerBI
spotultra_id: "28"
operation_id: Groups_GetGroupsAsAdmin
capability: tenant-inventory-audit/admin-groups/list
method: GET
path: /v1.0/myorg/admin/groups
host: api.powerbi.com
is_write: false
document: what-it-does
---

# PowerBI 28 — Groups_GetGroupsAsAdmin

## Operation

GET `/v1.0/myorg/admin/groups` — PowerBI plane, `api.powerbi.com`.

## What it does

This operation returns a list of workspaces for the organization, as an administrator. Unlike a caller-scoped workspace list, it is not limited to the workspaces the calling identity personally belongs to — it is the tenant administrator's view of workspaces across the organization. Microsoft documents these fields as deprecated: `value[].users` in the response (documented as empty and to be removed, though Microsoft's examples return it filled; use power-bi/39 (`Groups_GetGroupUsersAsAdmin`) or power-bi/61 (`WorkspaceInfo_PostWorkspaceInfo`) instead); `value[].reports[].users` in the response (documented as empty and to be removed; use power-bi/53 (`Reports_GetReportUsersAsAdmin`) or power-bi/61 (`WorkspaceInfo_PostWorkspaceInfo`) instead); `value[].reports[].subscriptions`, `value[].dashboards[].subscriptions` in the response (documented as empty and to be removed; use power-bi/52 (`Reports_GetReportSubscriptionsAsAdmin`) instead); `value[].reports[].subscriptions[].users`, `value[].dashboards[].subscriptions[].users` in the response (to be removed in an upcoming release; use power-bi/52 (`Reports_GetReportSubscriptionsAsAdmin`) or power-bi/18 (`Dashboards_GetDashboardSubscriptionsAsAdmin`) instead); `value[].dashboards[].users` in the response (documented as empty and to be removed; use power-bi/20 (`Dashboards_GetDashboardUsersAsAdmin`) or power-bi/61 (`WorkspaceInfo_PostWorkspaceInfo`) instead); `value[].datasets[].users` in the response (documented as empty and to be removed; use power-bi/27 (`Datasets_GetDatasetUsersAsAdmin`) or power-bi/61 (`WorkspaceInfo_PostWorkspaceInfo`) instead); `value[].dataflows[].users` in the response (documented as empty and to be removed; use power-bi/24 (`Dataflows_GetDataflowUsersAsAdmin`) or power-bi/61 (`WorkspaceInfo_PostWorkspaceInfo`) instead).

A `$top` value is required on every call and must be between 1 and 5000, so the caller always states how many results it wants back; `$skip` combines with `$top` to page through result sets larger than 5000. An optional `$filter` parameter accepts an OData condition, which the documentation illustrates with an example that finds deleted workspaces by filtering on `state eq 'Deleted'` — this is how an administrator can also surface workspaces beyond just the currently active ones. An optional `$expand` parameter can inline related workspace data — users, reports, dashboards, datasets, dataflows, or workbooks — directly into each returned workspace object rather than requiring a separate call per workspace.

## What it returns or changes

The response is an OData-wrapped array of workspace ("group") objects. Each workspace carries fields such as `id`, `name`, `isReadOnly`, `isOnDedicatedCapacity`, `capacityId`, `description`, `type`, `state`, and `hasWorkspaceLevelSettings`. When `$expand` is used, the requested related entities (users, reports, dashboards, datasets, dataflows, workbooks) are included inline on each workspace. This is a read: it changes no tenant state.

## Who can call it and at what scope

This is a PowerBI tenant-admin operation, under the `/admin/` path. Results are tenant-wide, not scoped to the caller's own workspace memberships: the call returns workspaces for the entire organization. The caller must be a Fabric administrator, or authenticate using a service principal; delegated permissions are supported. When authenticating via a service principal, the app must not have any admin-consent-required permissions for Power BI set on it in the Azure portal. The required delegated scope is Tenant.Read.All or Tenant.ReadWrite.All, which applies only to a standard delegated admin access token and must not be present when authenticating via a service principal.

## Limitations

Maximum 50 requests per hour or 15 requests per minute, per tenant. The call also times out after 30 seconds to prevent adverse effect on the Power BI service. The `$top` parameter is mandatory and must be in the range 1-5000 per call.
