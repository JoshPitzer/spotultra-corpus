---
plane: PowerBI
spotultra_id: "87"
operation_id: Dashboards_GetTile
capability: dashboards/dashboard-tiles/get-tile
method: GET
path: /v1.0/myorg/dashboards/{dashboardId}/tiles/{tileId}
host: api.powerbi.com
is_write: false
document: evidence
---

# PowerBI 87 — Dashboards_GetTile

## Spec source

`tools/sources/authoring/dashboards/actions/dashboard-tiles.json` — the operation located by `"x-spotultra-spotultra-id": "87"` on the PowerBI plane.

## Documentation sources

### `tools/sources/authoring/dashboards/actions/dashboard-tiles.json` (spec record)

"Returns the specified tile within the specified dashboard from **My workspace**." (`paths["/v1.0/myorg/dashboards/{dashboardId}/tiles/{tileId}"]["get"].summary`)
"Supported tiles include datasets and live tiles that contain an entire report page." (`paths["/v1.0/myorg/dashboards/{dashboardId}/tiles/{tileId}"]["get"].description`)
Required Scope: "Dashboard.ReadWrite.All or Dashboard.Read.All" (`paths["/v1.0/myorg/dashboards/{dashboardId}/tiles/{tileId}"]["get"].description`)
Limitations: "Titles that are edited in the report before the visual is added to the dashboard, are not returned. To return these titles, edit them in the dashboard." (`paths["/v1.0/myorg/dashboards/{dashboardId}/tiles/{tileId}"]["get"].description`)
URI Parameters: `dashboardId` (path, required, string uuid) — "The dashboard ID" (`paths["/v1.0/myorg/dashboards/{dashboardId}/tiles/{tileId}"]["get"].parameters[0].description`); `tileId` (path, required, string uuid) — "The tile ID" (`paths["/v1.0/myorg/dashboards/{dashboardId}/tiles/{tileId}"]["get"].parameters[1].description`).
`Tile` fields: `id` (uuid), `title` (string), `reportId` (uuid, "Available only for tiles created from a report" (`definitions["TileBaseProperties"].properties.reportId.description`)), `datasetId` (string, "Available only for tiles created from a report or by using a dataset, such as Q&A tiles" (`definitions["TileBaseProperties"].properties.datasetId.description`)), `rowSpan` (integer), `colSpan` (integer), `embedUrl` (string), `embedData` (string).

### https://learn.microsoft.com/en-us/rest/api/power-bi/dashboards/get-tile

Interface: `GET https://api.powerbi.com/v1.0/myorg/dashboards/{dashboardId}/tiles/{tileId}`
Responses: 200 OK returns a `Tile` object.
Sample request: `GET https://api.powerbi.com/v1.0/myorg/dashboards/{dashboardId}/tiles/{tileId}` returns a 200 response with a single tile object.

## Observed route scope

Independent live verification compared this individual route with named-workspace inventory and its group-scoped read for the same resource. The individual request succeeded for the verified named-workspace resource. The source summary describes My Workspace; the scope guidance records the observed additional acceptance without asserting arbitrary cross-workspace access. The successful response contract is unchanged.
