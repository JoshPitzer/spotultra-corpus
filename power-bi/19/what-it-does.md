---
plane: PowerBI
spotultra_id: "19"
operation_id: Dashboards_GetTilesAsAdmin
capability: tenant-inventory-audit/admin-dashboards/tiles
method: GET
path: /v1.0/myorg/admin/dashboards/{dashboardId}/tiles
host: api.powerbi.com
is_write: false
document: what-it-does
---

# PowerBI 19 — Dashboards_GetTilesAsAdmin

## Operation

GET `/v1.0/myorg/admin/dashboards/{dashboardId}/tiles` — PowerBI plane, `api.powerbi.com`.

## What it does

This is a tenant-admin operation under `/admin/` that returns the list of tiles within one specific dashboard, identified by its dashboard ID in the path. It works for any dashboard in the tenant, not only dashboards the caller personally owns or has been granted access to.

## What it returns or changes

This is a read-only call; it changes no tenant state and takes no optional parameters beyond the dashboard ID in the path. The response is an OData-wrapped array (`AdminTiles`) of `AdminTile` entries. Each entry reports the tile `id`, `title` (its display name), `embedUrl`, `embedData`, and its layout `rowSpan` and `colSpan`. `reportId` is included only for tiles created from a report, and `datasetId` is included only for tiles created from a report or built directly from a dataset, such as Q&A tiles.

## Who can call it and at what scope

This is a tenant-admin operation: it can be called against any dashboard in the tenant, and the caller's authority to see its tiles comes from their administrator role rather than from personal access to the dashboard. The caller must be a Fabric administrator or authenticate using a service principal; delegated permissions are supported. When authenticating with a standard delegated admin access token, the caller needs the delegated scope Tenant.Read.All or Tenant.ReadWrite.All; that scope must not be present when authenticating via a service principal, and any service principal used must not have admin-consent-required Power BI permissions configured in the Azure portal.

## Limitations

Maximum 200 requests per hour.
