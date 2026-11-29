---
plane: PowerBI
spotultra_id: "62"
operation_id: WorkspaceInfo_GetModifiedWorkspaces
capability: tenant-inventory-audit/scanner/modified-workspaces
method: GET
path: /v1.0/myorg/admin/workspaces/modified
host: api.powerbi.com
is_write: false
document: what-it-does
---

# PowerBI 62 — WorkspaceInfo_GetModifiedWorkspaces

## Operation

GET `/v1.0/myorg/admin/workspaces/modified` — PowerBI plane, `api.powerbi.com`.

## What it does

This operation gets a list of workspace IDs in the organization, as a tenant administrator. When the optional `modifiedSince` parameter is supplied as a date-time, only the IDs of workspaces that changed after that date-time are returned; without it, the IDs of all workspaces in the organization are returned. The `modifiedSince` value must fall between 30 minutes and 30 days prior to the current time — the lower bound exists to allow workspace changes time to take effect before being queried. This is a plain, synchronous read: it returns workspace IDs directly in the response, with no scan job to start or poll.

Two further optional parameters narrow the result: `excludePersonalWorkspaces` removes personal ("My workspace") workspaces from the results, and `excludeInActiveWorkspaces` removes inactive workspaces.

## What it returns or changes

The response is a plain array of objects, each carrying only an `id` field — the workspace object ID. No workspace name, state, capacity, or other metadata is included; this operation supplies only the set of IDs, typically as an input list for a subsequent, separate metadata scan or as a lightweight signal of which workspaces have recently changed. This is a read: it changes no tenant state.

## Who can call it and at what scope

This is a PowerBI tenant-admin operation, under the `/admin/` path. It returns workspace IDs across the entire organization, not scoped to the caller's own workspace memberships. The user must be a Fabric administrator, or authenticate using a service principal. When authenticating via a service principal, the app must not have any admin-consent-required permissions for Power BI set on it in the Azure portal. The required delegated scope is Tenant.Read.All or Tenant.ReadWrite.All, applicable only to a standard delegated admin access token and not present when authenticating via a service principal.

## Limitations

Maximum 30 requests per hour. The `modifiedSince` date-time must be between 30 minutes and 30 days prior to the current time.
