---
plane: PowerBI
spotultra_id: "88"
operation_id: Dashboards_CloneTile
capability: dashboards/dashboard-tiles/clone-tile
method: POST
path: /v1.0/myorg/dashboards/{dashboardId}/tiles/{tileId}/Clone
host: api.powerbi.com
is_write: true
document: what-it-does
---

# PowerBI 88 — Dashboards_CloneTile

## Operation

POST `/v1.0/myorg/dashboards/{dashboardId}/tiles/{tileId}/Clone` — PowerBI plane, `api.powerbi.com`.

## What it does

This operation clones an existing tile from a dashboard in the caller's own My workspace onto a target dashboard, creating a new tile. A required `targetDashboardId` names the destination dashboard, and an optional `targetWorkspaceId` names the destination workspace — an empty GUID means the target is My workspace, and if the parameter is omitted entirely the clone lands in the same workspace as the source tile. The clone carries over the underlying query, including the original report's filters, as is.

If the tile being cloned is linked to a report or dataset and the caller doesn't supply a `targetReportId` or `targetModelId` to rebind it, the outcome depends on where the clone lands: cloning within the same workspace carries the original report and dataset links over automatically, but cloning into a different workspace strips those links and leaves the new tile broken.

## What it returns or changes

This is a write: it creates a new tile on the target dashboard, copied from the source tile. On success it returns a `Tile` object representing the newly created clone, with the same fields as any tile — `id`, `title`, `rowSpan`, `colSpan`, `reportId` and `datasetId` (where applicable), `embedUrl`, and `embedData`. Optional body parameters shape the result: `targetReportId` rebinds the clone to a different report, `targetModelId` rebinds it to a different dataset, and `positionConflictAction` (`Tail` or `Abort`) controls what happens if the clone's position on the target dashboard conflicts with an existing tile — `Tail` places it at the end (the default), `Abort` cancels the request instead.

## Who can call it and at what scope

The source tile is read from the caller's own My workspace, but the clone's destination is not limited to that scope — the caller can direct the clone to any workspace they can name via `targetWorkspaceId`. It requires the `Dashboard.ReadWrite.All` delegated scope. The spec and documentation do not state which identities (user, service principal, managed identity) are supported for this specific My-workspace-sourced call — unlike the equivalent in-group operation, no service-principal note is documented for it.

## Limitations

None stated beyond the report/dataset link behavior on cross-workspace clones described above.
