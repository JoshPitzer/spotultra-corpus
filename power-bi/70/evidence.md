---
plane: PowerBI
spotultra_id: "70"
operation_id: Apps_GetTile
capability: apps/installed-apps/get-tile
method: GET
path: /v1.0/myorg/apps/{appId}/dashboards/{dashboardId}/tiles/{tileId}
host: api.powerbi.com
is_write: false
document: evidence
---

# PowerBI 70 — Apps_GetTile

## Spec source

`tools/sources/authoring/apps/actions/installed-apps.json` — the operation located by `"x-spotultra-spotultra-id": "70"` on the PowerBI plane.

## Documentation sources

### `tools/sources/authoring/apps/actions/installed-apps.json` (spec record)

"Returns the specified tile within the specified dashboard from the specified app." (`paths["/v1.0/myorg/apps/{appId}/dashboards/{dashboardId}/tiles/{tileId}"]["get"].summary`)
"Supported tiles include datasets and live tiles that contain an entire report page." (`paths["/v1.0/myorg/apps/{appId}/dashboards/{dashboardId}/tiles/{tileId}"]["get"].description`)
Required Scope: Dashboard.ReadWrite.All or Dashboard.Read.All (`paths["/v1.0/myorg/apps/{appId}/dashboards/{dashboardId}/tiles/{tileId}"]["get"].description`)
Limitations: "Service principal authentication isn't supported." (`paths["/v1.0/myorg/apps/{appId}/dashboards/{dashboardId}/tiles/{tileId}"]["get"].description`)
`Tile` fields: `id` (uuid); `title`; `reportId` (uuid) — "Available only for tiles created from a report." (`definitions["TileBaseProperties"].properties.reportId.description`); `datasetId` — "Available only for tiles created from a report or by using a dataset, such as Q&A tiles." (`definitions["TileBaseProperties"].properties.datasetId.description`); `rowSpan` and `colSpan` (integers); `embedUrl` and `embedData`.

### https://learn.microsoft.com/en-us/rest/api/power-bi/apps/get-tile

Request: `GET https://api.powerbi.com/v1.0/myorg/apps/{appId}/dashboards/{dashboardId}/tiles/{tileId}`.
URI parameters: `appId` (path, required, string uuid) — the app ID; `dashboardId` (path, required, string uuid) — the dashboard ID; `tileId` (path, required, string uuid) — the tile ID.
Response 200: a single `Tile` object.
Sample response shows one tile with `id`, `title`, `embedUrl`, `rowSpan`, `colSpan`, `reportId`, and `datasetId` populated.
