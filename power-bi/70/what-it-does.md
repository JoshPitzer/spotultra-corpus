---
plane: PowerBI
spotultra_id: "70"
operation_id: Apps_GetTile
capability: apps/installed-apps/get-tile
method: GET
path: /v1.0/myorg/apps/{appId}/dashboards/{dashboardId}/tiles/{tileId}
host: api.powerbi.com
is_write: false
document: what-it-does
---

# PowerBI 70 — Apps_GetTile

## Operation

GET `/v1.0/myorg/apps/{appId}/dashboards/{dashboardId}/tiles/{tileId}` — PowerBI plane, `api.powerbi.com`.

## What it does

Returns the details for one specific tile on one specific dashboard inside one specific installed Power BI app, identified by the app id, dashboard id, and tile id together. Per the Microsoft documentation, supported tiles include datasets and live tiles that contain an entire report page. It's a single-item lookup: all three ids must already be known. It does not return a list of tiles.

## What it returns or changes

Returns a single `Tile` object with: `id`, `title`, `rowSpan`, `colSpan`, `embedUrl`, `embedData`, `reportId` (present only for tiles created from a report), and `datasetId` (present only for tiles created from a report or a dataset, such as Q&A tiles). The three required path parameters are `appId`, `dashboardId`, and `tileId`.

## Who can call it and at what scope

Caller-scoped: it returns the tile as visible to the calling user within a dashboard and app they have access to, not a tenant-wide view. It requires the delegated `Dashboard.ReadWrite.All` or `Dashboard.Read.All` scope and is called by a signed-in user identity; the Microsoft documentation states service principal authentication isn't supported.

## Limitations

Service principal authentication isn't supported. No rate limit, pagination, or preview/beta flag is stated in either source.
