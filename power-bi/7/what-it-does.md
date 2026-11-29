---
plane: PowerBI
spotultra_id: "7"
operation_id: Apps_GetAppsAsAdmin
capability: tenant-inventory-audit/admin-apps/list
method: GET
path: /v1.0/myorg/admin/apps
host: api.powerbi.com
is_write: false
document: what-it-does
---

# PowerBI 7 — Apps_GetAppsAsAdmin

## Operation

GET `/v1.0/myorg/admin/apps` — PowerBI plane, `api.powerbi.com`.

## What it does

This operation returns the list of Power BI apps installed across the organization's tenant — not only the apps the calling user has installed or published, but every app in the organization. Each entry identifies the app, who published it, its associated workspace, and when it was last updated.

The caller must supply `$top`, the number of apps to request, since this parameter is required by the operation. An optional `$skip` parameter lets the caller skip a number of entries, which combined with `$top` allows paging through the full list of the organization's apps.

## What it returns or changes

The response is an `AdminApps` OData wrapper containing `value`, an array of `AdminApp` objects. Each `AdminApp` carries `id`, `name`, `description`, `lastUpdate`, `publishedBy`, and `workspaceId`, the ID of the workspace the app is associated with. The required `$top` parameter sets how many apps are returned; the optional `$skip` parameter sets how many entries are skipped before returning results, enabling pagination.

## Who can call it and at what scope

This is a tenant-admin operation under `/admin/`: it lists apps for the whole organization, not only apps belonging to or installed by the calling user. The caller must be a Fabric administrator, or authenticate using a service principal; delegated permissions are supported. The required scope is Tenant.Read.All or Tenant.ReadWrite.All, relevant only when authenticating via a standard delegated admin access token — it must not be present when authenticating via a service principal. When authenticating as a service principal, the app must not have any admin-consent-required Power BI permissions configured on it in the Azure portal.

## Limitations

Maximum 200 requests per hour. The `$top` query parameter is required.
