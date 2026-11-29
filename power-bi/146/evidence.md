---
plane: PowerBI
spotultra_id: "146"
operation_id: Dashboards_GetTileInGroup
capability: dashboards/dashboard-tiles/get-tile
method: GET
path: /v1.0/myorg/groups/{groupId}/dashboards/{dashboardId}/tiles/{tileId}
host: api.powerbi.com
is_write: false
document: evidence
---

# PowerBI 146 — Dashboards_GetTileInGroup

## Spec source

`tools/sources/authoring/dashboards/actions/dashboard-tiles.json` — the operation located by `"x-spotultra-spotultra-id": "146"` on the PowerBI plane.

## Documentation sources

### `tools/sources/authoring/dashboards/actions/dashboard-tiles.json` (spec record)

"Returns the specified tile within the specified dashboard from the specified workspace." (`paths["/v1.0/myorg/groups/{groupId}/dashboards/{dashboardId}/tiles/{tileId}"]["get"].summary`)
"Supported tiles include datasets and live tiles that contain an entire report page." (`paths["/v1.0/myorg/groups/{groupId}/dashboards/{dashboardId}/tiles/{tileId}"]["get"].description`)
Permissions: "This API call can be called by a service principal profile. For more information see: Service principal profiles in Power BI Embedded." (`paths["/v1.0/myorg/groups/{groupId}/dashboards/{dashboardId}/tiles/{tileId}"]["get"].description`)
Required Scope: "Dashboard.ReadWrite.All or Dashboard.Read.All" (`paths["/v1.0/myorg/groups/{groupId}/dashboards/{dashboardId}/tiles/{tileId}"]["get"].description`)
Limitations: "Titles that are edited in the report before the visual is added to the dashboard, are not returned. To return these titles, edit them in the dashboard." (`paths["/v1.0/myorg/groups/{groupId}/dashboards/{dashboardId}/tiles/{tileId}"]["get"].description`)
URI Parameters: `dashboardId` (path, required, string uuid) — "The dashboard ID" (`paths["/v1.0/myorg/groups/{groupId}/dashboards/{dashboardId}/tiles/{tileId}"]["get"].parameters[1].description`); `groupId` (path, required, string uuid) — "The workspace ID" (`paths["/v1.0/myorg/groups/{groupId}/dashboards/{dashboardId}/tiles/{tileId}"]["get"].parameters[0].description`); `tileId` (path, required, string uuid) — "The tile ID" (`paths["/v1.0/myorg/groups/{groupId}/dashboards/{dashboardId}/tiles/{tileId}"]["get"].parameters[2].description`).
`Tile` fields: `id` (uuid), `title` (string), `reportId` (uuid, "Available only for tiles created from a report" (`definitions["TileBaseProperties"].properties.reportId.description`)), `datasetId` (string, "Available only for tiles created from a report or by using a dataset, such as Q&A tiles" (`definitions["TileBaseProperties"].properties.datasetId.description`)), `rowSpan` (integer), `colSpan` (integer), `embedUrl` (string), `embedData` (string).

### https://learn.microsoft.com/en-us/rest/api/power-bi/dashboards/get-tile-in-group

Interface: `GET https://api.powerbi.com/v1.0/myorg/groups/{groupId}/dashboards/{dashboardId}/tiles/{tileId}`
Responses: 200 OK returns a `Tile` object.
Sample request: `GET https://api.powerbi.com/v1.0/myorg/groups/{groupId}/dashboards/{dashboardId}/tiles/{tileId}` returns a 200 response with a single tile object (an always-present uuid `id` plus optional `title`, `reportId`, `datasetId`, integer `rowSpan` and `colSpan`, `embedUrl` and `embedData`) whose `embedUrl` includes the `groupId`.
