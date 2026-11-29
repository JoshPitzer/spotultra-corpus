---
plane: PowerBI
spotultra_id: "69"
operation_id: Apps_GetTiles
capability: apps/installed-apps/list-tiles
method: GET
path: /v1.0/myorg/apps/{appId}/dashboards/{dashboardId}/tiles
host: api.powerbi.com
is_write: false
document: what-it-does
---

# PowerBI 69 — Apps_GetTiles

## Operation

GET `/v1.0/myorg/apps/{appId}/dashboards/{dashboardId}/tiles` — PowerBI plane, `api.powerbi.com`.

## What it does

Returns the full list of tiles placed on one specific dashboard inside one specific installed Power BI app. Each entry describes one tile — its id, title, layout span, embed information, and, where the tile was created from a report or dataset, the source report or dataset id. It does not return the dashboard's own metadata, and it does not return a single tile in isolation.

## What it returns or changes

Returns an OData-wrapped collection (`Tiles`) whose `value` array holds `Tile` objects. Each tile carries: `id`, `title`, `rowSpan`, `colSpan`, `embedUrl`, `embedData`, `reportId` (present only for tiles created from a report), and `datasetId` (present only for tiles created from a report or a dataset, such as Q&A tiles). The two required path parameters are `appId` and `dashboardId`.

## Who can call it and at what scope

Caller-scoped: it returns the tiles on a dashboard as visible to the calling user, not a tenant-wide listing. It requires the delegated `Dashboard.ReadWrite.All` or `Dashboard.Read.All` scope and is called by a signed-in user identity; the Microsoft documentation states service principal authentication isn't supported.

## Limitations

Service principal authentication isn't supported. No rate limit, pagination, or preview/beta flag is stated in either source.
