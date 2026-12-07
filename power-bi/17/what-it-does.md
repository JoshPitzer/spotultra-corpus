---
plane: PowerBI
spotultra_id: "17"
operation_id: Dashboards_GetDashboardsAsAdmin
capability: tenant-inventory-audit/admin-dashboards/list
method: GET
path: /v1.0/myorg/admin/dashboards
host: api.powerbi.com
is_write: false
document: what-it-does
---

# PowerBI 17 — Dashboards_GetDashboardsAsAdmin

## Operation

GET `/v1.0/myorg/admin/dashboards` — PowerBI plane, `api.powerbi.com`.

## What it does

This is a tenant-admin operation under `/admin/` that returns a list of dashboards for the whole organization, not only the dashboards the caller personally owns or has been granted access to. It works across every workspace in the tenant in a single call. Microsoft documents these fields as deprecated: `value[].users` in the response (documented as empty and to be removed; use power-bi/20 (`Dashboards_GetDashboardUsersAsAdmin`) or power-bi/61 (`WorkspaceInfo_PostWorkspaceInfo`) instead); `value[].subscriptions` in the response (documented as empty and to be removed; use power-bi/52 (`Reports_GetReportSubscriptionsAsAdmin`) instead); `value[].subscriptions[].users` in the response (to be removed in an upcoming release; use power-bi/52 (`Reports_GetReportSubscriptionsAsAdmin`) or power-bi/18 (`Dashboards_GetDashboardSubscriptionsAsAdmin`) instead).

The caller can narrow or shape the result with optional query parameters: `$filter` restricts the list to a subset using an OData filter condition, `$top` returns only the first n results, and `$skip` skips the first n results for paging through a large tenant. The `$expand` parameter accepts a comma-separated list of data types to inline in the response and supports `tiles`, so a single call can return each dashboard together with the tiles that belong to it.

## What it returns or changes

This is a read-only call; it changes no tenant state. The response is an OData-wrapped array (`AdminDashboards`) of `AdminDashboard` entries. Each entry reports the dashboard `id`, `displayName`, whether it `isReadOnly`, its `webUrl` and `embedUrl`, and its `workspaceId` — a property returned only by this admin listing. `appId` is included only if the dashboard belongs to an app. When `$expand=tiles` is used, each dashboard also includes its `tiles` array.

## Who can call it and at what scope

This is a tenant-admin operation: the results span every dashboard in every workspace across the tenant, not just dashboards the caller has access to. The caller must be a Fabric administrator or authenticate using a service principal; delegated permissions are supported. When authenticating with a standard delegated admin access token, the caller needs the delegated scope Tenant.Read.All or Tenant.ReadWrite.All; that scope must not be present when authenticating via a service principal, and any service principal used must not have admin-consent-required Power BI permissions configured in the Azure portal.

## Limitations

Maximum 50 requests per hour or 5 requests per minute, per tenant.
