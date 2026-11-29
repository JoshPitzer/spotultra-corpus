---
plane: PowerBI
spotultra_id: "145"
operation_id: Dashboards_GetTilesInGroup
capability: dashboards/dashboard-tiles/list-tiles
method: GET
path: /v1.0/myorg/groups/{groupId}/dashboards/{dashboardId}/tiles
host: api.powerbi.com
is_write: false
document: evidence
---

# PowerBI 145 — Dashboards_GetTilesInGroup

## Spec source

`tools/sources/authoring/dashboards/actions/dashboard-tiles.json` — the operation located by `"x-spotultra-spotultra-id": "145"` on the PowerBI plane.

## Documentation sources

### `tools/sources/authoring/dashboards/actions/dashboard-tiles.json` (spec record)

"Returns a list of tiles within the specified dashboard from the specified workspace." (`paths["/v1.0/myorg/groups/{groupId}/dashboards/{dashboardId}/tiles"]["get"].summary`)
"Supported tiles include datasets and live tiles that contain an entire report page." (`paths["/v1.0/myorg/groups/{groupId}/dashboards/{dashboardId}/tiles"]["get"].description`)
Permissions: "This API call can be called by a service principal profile. For more information see: Service principal profiles in Power BI Embedded." (`paths["/v1.0/myorg/groups/{groupId}/dashboards/{dashboardId}/tiles"]["get"].description`)
Required Scope: "Dashboard.ReadWrite.All or Dashboard.Read.All" (`paths["/v1.0/myorg/groups/{groupId}/dashboards/{dashboardId}/tiles"]["get"].description`)
Limitations: "Titles that are edited in the report before the visual is added to the dashboard, are not returned. To return these titles, edit them in the dashboard." (`paths["/v1.0/myorg/groups/{groupId}/dashboards/{dashboardId}/tiles"]["get"].description`)
URI Parameters: `dashboardId` (path, required, string uuid) — "The dashboard ID" (`paths["/v1.0/myorg/groups/{groupId}/dashboards/{dashboardId}/tiles"]["get"].parameters[1].description`); `groupId` (path, required, string uuid) — "The workspace ID" (`paths["/v1.0/myorg/groups/{groupId}/dashboards/{dashboardId}/tiles"]["get"].parameters[0].description`).
`Tile` fields: `id` (uuid), `title` (string), `reportId` (uuid, "Available only for tiles created from a report" (`definitions["TileBaseProperties"].properties.reportId.description`)), `datasetId` (string, "Available only for tiles created from a report or by using a dataset, such as Q&A tiles" (`definitions["TileBaseProperties"].properties.datasetId.description`)), `rowSpan` (integer), `colSpan` (integer), `embedUrl` (string), `embedData` (string).

### https://learn.microsoft.com/en-us/rest/api/power-bi/dashboards/get-tiles-in-group

Interface: `GET https://api.powerbi.com/v1.0/myorg/groups/{groupId}/dashboards/{dashboardId}/tiles`
Responses: 200 OK returns a `Tiles` object.
`Tiles` fields: `@odata.context` (string) and `value` (array of `Tile`).
Sample request: `GET https://api.powerbi.com/v1.0/myorg/groups/{groupId}/dashboards/{dashboardId}/tiles` returns a 200 response whose `value` array holds `Tile` objects (an always-present uuid `id` plus optional `title`, `reportId`, `datasetId`, integer `rowSpan` and `colSpan`, `embedUrl` and `embedData`), each tile's `embedUrl` including the `groupId`.
