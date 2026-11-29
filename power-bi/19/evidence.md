---
plane: PowerBI
spotultra_id: "19"
operation_id: Dashboards_GetTilesAsAdmin
capability: tenant-inventory-audit/admin-dashboards/tiles
method: GET
path: /v1.0/myorg/admin/dashboards/{dashboardId}/tiles
host: api.powerbi.com
is_write: false
document: evidence
---

# PowerBI 19 — Dashboards_GetTilesAsAdmin

## Spec source

`tools/sources/authoring/tenant-inventory-audit/actions/admin-dashboards.json` — the operation located by `"x-spotultra-spotultra-id": "19"` on the PowerBI plane.

## Documentation sources

### `tools/sources/authoring/tenant-inventory-audit/actions/admin-dashboards.json` (spec record)

Returns a list of tiles within the specified dashboard. (`paths["/v1.0/myorg/admin/dashboards/{dashboardId}/tiles"]["get"].summary`)
Permissions: the user must be a Fabric administrator or authenticate using a service principal. Delegated permissions are supported. (`paths["/v1.0/myorg/admin/dashboards/{dashboardId}/tiles"]["get"].description`)
Required Scope: Tenant.Read.All or Tenant.ReadWrite.All. Relevant only when authenticating via a standard delegated admin access token; must not be present when authentication via a service principal is used. (`paths["/v1.0/myorg/admin/dashboards/{dashboardId}/tiles"]["get"].description`)
Limitations: maximum 200 requests per hour. (`paths["/v1.0/myorg/admin/dashboards/{dashboardId}/tiles"]["get"].description`)

### https://learn.microsoft.com/en-us/rest/api/power-bi/admin/dashboards-get-tiles-as-admin

When running under service principal authentication, an app must not have any admin-consent required permissions for Power BI set on it in the Azure portal.
Interface: `GET https://api.powerbi.com/v1.0/myorg/admin/dashboards/{dashboardId}/tiles`.
URI parameter: `dashboardId` (path, required, string, uuid) — the dashboard ID.
Response `AdminTiles` (OData wrapper) contains `@odata.context` and `value` (array of `AdminTile`).
`AdminTile` fields: `id`, `title` (the display name of the tile), `embedUrl`, `embedData`, `rowSpan`, `colSpan`, `reportId` (available only for tiles created from a report), `datasetId` (available only for tiles created from a report or by using a dataset, such as Q&A tiles).
Sample response shows a tile with `id`, `title`, `embedUrl`, `rowSpan`, `colSpan`, `reportId`, and `datasetId`.
