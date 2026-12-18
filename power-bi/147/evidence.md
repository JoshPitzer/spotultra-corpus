---
plane: PowerBI
spotultra_id: "147"
operation_id: Dashboards_CloneTileInGroup
capability: dashboards/dashboard-tiles/clone-tile
method: POST
path: /v1.0/myorg/groups/{groupId}/dashboards/{dashboardId}/tiles/{tileId}/Clone
host: api.powerbi.com
is_write: true
document: evidence
---

# PowerBI 147 — Dashboards_CloneTileInGroup

## Spec source

`tools/sources/authoring/dashboards/actions/dashboard-tiles.json` — the operation located by `"x-spotultra-spotultra-id": "147"` on the PowerBI plane.

## Documentation sources

### `tools/sources/authoring/dashboards/actions/dashboard-tiles.json` (spec record)

"Clones the specified tile from the specified workspace." (`paths["/v1.0/myorg/groups/{groupId}/dashboards/{dashboardId}/tiles/{tileId}/Clone"]["post"].summary`)
"When a tile is cloned to another workspace and bound to another report and dataset, it's cloned as is with its underlying query containing the original report filters." (`paths["/v1.0/myorg/groups/{groupId}/dashboards/{dashboardId}/tiles/{tileId}/Clone"]["post"].description`)
"If the target report ID and target dataset are missing, the following can occur: If you're cloning a tile within the same workspace, the report and dataset links will be cloned from the source tile. If you're cloning a tile within a different workspace, report and dataset links will be removed, and the tile will be broken." (`paths["/v1.0/myorg/groups/{groupId}/dashboards/{dashboardId}/tiles/{tileId}/Clone"]["post"].description`)
Permissions: "This API call can be called by a service principal profile. For more information see: Service principal profiles in Power BI Embedded." (`paths["/v1.0/myorg/groups/{groupId}/dashboards/{dashboardId}/tiles/{tileId}/Clone"]["post"].description`)
Required Scope: "Dashboard.ReadWrite.All" (`paths["/v1.0/myorg/groups/{groupId}/dashboards/{dashboardId}/tiles/{tileId}/Clone"]["post"].description`)
URI Parameters: `dashboardId` (path, required, string uuid) — "The dashboard ID" (`paths["/v1.0/myorg/groups/{groupId}/dashboards/{dashboardId}/tiles/{tileId}/Clone"]["post"].parameters[1].description`); `groupId` (path, required, string uuid) — "The workspace ID" (`paths["/v1.0/myorg/groups/{groupId}/dashboards/{dashboardId}/tiles/{tileId}/Clone"]["post"].parameters[0].description`); `tileId` (path, required, string uuid) — "The tile ID" (`paths["/v1.0/myorg/groups/{groupId}/dashboards/{dashboardId}/tiles/{tileId}/Clone"]["post"].parameters[2].description`).
Request Body (`CloneTileRequest`): `targetDashboardId` (required, uuid) — "The target dashboard ID" (`definitions["CloneTileRequest"].properties.targetDashboardId.description`); `targetWorkspaceId` (optional, uuid) — "An empty GUID (00000000-0000-0000-0000-000000000000) indicates **My workspace**. If this parameter isn't provided, the tile will be cloned within the same workspace as the source tile." (`definitions["CloneTileRequest"].properties.targetWorkspaceId.description`); `targetReportId` (optional, uuid) — "When cloning a tile linked to a report, pass the target report ID to rebind the new tile to a different report." (`definitions["CloneTileRequest"].properties.targetReportId.description`); `targetModelId` (optional, string) — "When cloning a tile linked to a dataset, pass the target model ID to rebind the new tile to a different dataset." (`definitions["CloneTileRequest"].properties.targetModelId.description`); `positionConflictAction` (optional, enum `Tail`/`Abort`) — "If there's a conflict and this parameter isn't provided, then the default value `Tail` will be applied. If there's no conflict, then the cloned tile will have the same position as in the source." (`definitions["CloneTileRequest"].properties.positionConflictAction.description`)

### https://learn.microsoft.com/en-us/rest/api/power-bi/dashboards/clone-tile-in-group

Interface: `POST https://api.powerbi.com/v1.0/myorg/groups/{groupId}/dashboards/{dashboardId}/tiles/{tileId}/Clone`
Responses: 200 OK returns a `Tile` object (the newly cloned tile).

## Observed service behavior

The spec says a tile cloned into a different workspace without a target report ID and target dataset
loses its report and dataset links and is broken. The service does not create such a tile. On
2026-12-18 (UTC), in the test tenant, this operation was sent a report tile from a named workspace
with `targetDashboardId` naming a dashboard in My workspace, `targetWorkspaceId` the empty GUID, and no
`targetReportId`. It answered 400 with error code `InvalidRequest` and the message `Clone tile requires
a target report id to be provided for cloning a report tile to a different workspace`, and created no
tile. A report tile cloned into a different workspace, My workspace included, needs `targetReportId`.
The contract cannot express a member that is required only when another member names a different
workspace, so the card and the value directory state it.
