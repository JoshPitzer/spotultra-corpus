---
plane: PowerBI
spotultra_id: "69"
operation_id: Apps_GetTiles
capability: apps/installed-apps/list-tiles
method: GET
path: /v1.0/myorg/apps/{appId}/dashboards/{dashboardId}/tiles
host: api.powerbi.com
is_write: false
document: evidence
---

# PowerBI 69 — Apps_GetTiles

## Spec source

`tools/sources/authoring/apps/actions/installed-apps.json` — the operation located by `"x-spotultra-spotultra-id": "69"` on the PowerBI plane.

## Documentation sources

### `tools/sources/authoring/apps/actions/installed-apps.json` (spec record)

"Returns a list of tiles within the specified dashboard from the specified app." (`paths["/v1.0/myorg/apps/{appId}/dashboards/{dashboardId}/tiles"]["get"].summary`)
Required Scope: Dashboard.ReadWrite.All or Dashboard.Read.All (`paths["/v1.0/myorg/apps/{appId}/dashboards/{dashboardId}/tiles"]["get"].description`)
Limitations: "Service principal authentication isn't supported." (`paths["/v1.0/myorg/apps/{appId}/dashboards/{dashboardId}/tiles"]["get"].description`)
`Tile` fields: `id` (uuid) — the tile ID; `title` — the display name of the tile; `reportId` (uuid) — "Available only for tiles created from a report." (`definitions["TileBaseProperties"].properties.reportId.description`); `datasetId` — "Available only for tiles created from a report or by using a dataset, such as Q&A tiles." (`definitions["TileBaseProperties"].properties.datasetId.description`); `rowSpan` and `colSpan` (integers) — tile span rows/columns; `embedUrl` and `embedData`.

### https://learn.microsoft.com/en-us/rest/api/power-bi/apps/get-tiles

Request: `GET https://api.powerbi.com/v1.0/myorg/apps/{appId}/dashboards/{dashboardId}/tiles`.
URI parameters: `appId` (path, required, string uuid) — the app ID; `dashboardId` (path, required, string uuid) — the dashboard ID.
Response 200: `Tiles`, an OData wrapper whose `value` array holds `Tile` objects.
The 200 response's `value` array holds `Tile` objects with `id` (string, uuid, always present) and optional `title`, `embedUrl`, `reportId` (uuid) and `datasetId` (strings) and `rowSpan` and `colSpan` (integers).
