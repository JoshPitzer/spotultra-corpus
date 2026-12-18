---
plane: PowerBI
spotultra_id: "88"
operation_id: Dashboards_CloneTile
capability: dashboards/dashboard-tiles/clone-tile
method: POST
path: /v1.0/myorg/dashboards/{dashboardId}/tiles/{tileId}/Clone
host: api.powerbi.com
is_write: true
document: evidence
---

# PowerBI 88 — Dashboards_CloneTile

## Spec source

`tools/sources/authoring/dashboards/actions/dashboard-tiles.json` — the operation located by `"x-spotultra-spotultra-id": "88"` on the PowerBI plane.

## Documentation sources

### `tools/sources/authoring/dashboards/actions/dashboard-tiles.json` (spec record)

"Clones the specified tile from **My workspace**." (`paths["/v1.0/myorg/dashboards/{dashboardId}/tiles/{tileId}/Clone"]["post"].summary`)
"When a tile is cloned to another workspace and bound to another report and dataset, it's cloned as is with its underlying query containing the original report filters." (`paths["/v1.0/myorg/dashboards/{dashboardId}/tiles/{tileId}/Clone"]["post"].description`)
"If the target report ID and target dataset are missing, the following can occur: If you're cloning a tile within the same workspace, the report and dataset links will be cloned from the source tile. If you're cloning a tile within a different workspace, report and dataset links will be removed, and the tile will be broken." (`paths["/v1.0/myorg/dashboards/{dashboardId}/tiles/{tileId}/Clone"]["post"].description`)
Required Scope: "Dashboard.ReadWrite.All" (`paths["/v1.0/myorg/dashboards/{dashboardId}/tiles/{tileId}/Clone"]["post"].description`)
URI Parameters: `dashboardId` (path, required, string uuid) — "The dashboard ID" (`paths["/v1.0/myorg/dashboards/{dashboardId}/tiles/{tileId}/Clone"]["post"].parameters[0].description`); `tileId` (path, required, string uuid) — "The tile ID" (`paths["/v1.0/myorg/dashboards/{dashboardId}/tiles/{tileId}/Clone"]["post"].parameters[1].description`).
Request Body (`CloneTileRequest`): `targetDashboardId` (required, uuid) — "The target dashboard ID" (`definitions["CloneTileRequest"].properties.targetDashboardId.description`); `targetWorkspaceId` (optional, uuid) — "An empty GUID (00000000-0000-0000-0000-000000000000) indicates **My workspace**. If this parameter isn't provided, the tile will be cloned within the same workspace as the source tile." (`definitions["CloneTileRequest"].properties.targetWorkspaceId.description`); `targetReportId` (optional, uuid) — "When cloning a tile linked to a report, pass the target report ID to rebind the new tile to a different report." (`definitions["CloneTileRequest"].properties.targetReportId.description`); `targetModelId` (optional, string) — "When cloning a tile linked to a dataset, pass the target model ID to rebind the new tile to a different dataset." (`definitions["CloneTileRequest"].properties.targetModelId.description`); `positionConflictAction` (optional, enum `Tail`/`Abort`) — "If there's a conflict and this parameter isn't provided, then the default value `Tail` will be applied. If there's no conflict, then the cloned tile will have the same position as in the source." (`definitions["CloneTileRequest"].properties.positionConflictAction.description`)

### https://learn.microsoft.com/en-us/rest/api/power-bi/dashboards/clone-tile

Interface: `POST https://api.powerbi.com/v1.0/myorg/dashboards/{dashboardId}/tiles/{tileId}/Clone`
Responses: 200 OK returns a `Tile` object (the newly cloned tile).

## Source identity verification

The read-only published app dashboard and its tile were readable. Cloning that pair returned HTTP 404 PowerBIEntityNotFound. An authorized inventory linked the app copy to the underlying dashboard. Listing the original's tiles returned a different tile ID. Cloning the original pair into the same target returned HTTP 200 and the target list contained the new tile. The source rule uses the read-only flag and leaves the destination selection and read operations unchanged.

## Observed write scope

An independent actual request through this individual route succeeded against an accessible named-workspace resource, with separate group ownership checks and a fresh state readback. The scope guidance reflects that write-specific evidence. It does not infer write access from related GET behavior or establish arbitrary workspace access.

## Observed service behavior

The spec says a tile cloned into a different workspace without a target report ID and target dataset
loses its report and dataset links and is broken. The service does not create such a tile. On
2026-12-18 (UTC), in the test tenant, this operation was sent a report tile from a My workspace
dashboard with `targetDashboardId` naming a dashboard in a named workspace, `targetWorkspaceId` that
workspace, and no `targetReportId`. It answered 400 with error code `InvalidRequest` and the message
`Clone tile requires a target report id to be provided for cloning a report tile to a different
workspace`, and created no tile. The same request with `targetReportId` naming a report in the target
workspace answered 200 and returned the new tile bound to that report. A report tile cloned into a
different workspace needs `targetReportId`. The contract cannot express a member that is required only
when another member names a different workspace, so the card and the value directory state it.
