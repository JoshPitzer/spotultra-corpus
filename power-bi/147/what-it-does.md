---
plane: PowerBI
spotultra_id: "147"
operation_id: Dashboards_CloneTileInGroup
capability: dashboards/dashboard-tiles/clone-tile
method: POST
path: /v1.0/myorg/groups/{groupId}/dashboards/{dashboardId}/tiles/{tileId}/Clone
host: api.powerbi.com
is_write: true
document: what-it-does
---

# PowerBI 147 — Dashboards_CloneTileInGroup

## Operation

POST `/v1.0/myorg/groups/{groupId}/dashboards/{dashboardId}/tiles/{tileId}/Clone` — PowerBI plane, `api.powerbi.com`.

## What it does

This operation clones an existing tile from a dashboard that belongs to a named workspace (group) onto a target dashboard, creating a new tile. A required `targetDashboardId` names the destination dashboard, and an optional `targetWorkspaceId` names the destination workspace — an empty GUID means the target is My workspace, and if the parameter is omitted entirely the clone lands in the same workspace as the source tile. The clone carries over the underlying query, including the original report's filters, as is.

Where the clone lands decides whether `targetReportId` is needed. Cloning within the same workspace carries the source tile's report and dataset links over, so `targetReportId` and `targetModelId` can be left out. Cloning a report tile into a different workspace, My workspace included, requires `targetReportId`, a report in the target workspace: without it the service refuses with 400 `InvalidRequest` ("Clone tile requires a target report id to be provided for cloning a report tile to a different workspace") and creates no tile.

## What it returns or changes

This is a write: it creates a new tile on the target dashboard, copied from the source tile in the named workspace. On success it returns a `Tile` object representing the newly created clone, with the same fields as any tile — `id`, `title`, `rowSpan`, `colSpan`, `reportId` and `datasetId` (where applicable), `embedUrl`, and `embedData`. Optional body parameters shape the result: `targetReportId` rebinds the clone to a different report, `targetModelId` rebinds it to a different dataset, and `positionConflictAction` (`Tail` or `Abort`) controls what happens if the clone's position on the target dashboard conflicts with an existing tile — `Tail` places it at the end (the default), `Abort` cancels the request instead.

## Who can call it and at what scope

The source tile is read from a dashboard belonging to a specific named workspace, and the caller needs access to that workspace to clone from it; the clone's destination is not limited to that workspace — the caller can direct the clone to any workspace they can name via `targetWorkspaceId`. It requires the `Dashboard.ReadWrite.All` delegated scope. It can also be called by a service principal profile, as documented for Power BI Embedded scenarios.

## Limitations

None stated beyond the report/dataset link behavior on cross-workspace clones described above.
