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

Clones a tile from the original source dashboard into a target dashboard. When the dashboard list shows a read-only app copy, resolve the original dashboard in its source workspace and list its tiles again. Use the dashboard and tile IDs from that same original. The individual route also succeeded for an accessible named-workspace source whose ownership was verified separately.

If the tile being cloned is linked to a report or dataset and the caller doesn't supply a `targetReportId` or `targetModelId` to rebind it, the outcome depends on where the clone lands: cloning within the same workspace carries the original report and dataset links over automatically, but cloning into a different workspace strips those links and leaves the new tile broken.

## What it returns or changes

This is a write: it creates a new tile on the target dashboard, copied from the source tile. On success it returns a `Tile` object representing the newly created clone, with the same fields as any tile — `id`, `title`, `rowSpan`, `colSpan`, `reportId` and `datasetId` (where applicable), `embedUrl`, and `embedData`. Optional body parameters shape the result: `targetReportId` rebinds the clone to a different report, `targetModelId` rebinds it to a different dataset, and `positionConflictAction` (`Tail` or `Abort`) controls what happens if the clone's position on the target dashboard conflicts with an existing tile — `Tail` places it at the end (the default), `Abort` cancels the request instead.

## Who can call it and at what scope

Requires `Dashboard.ReadWrite.All` and the necessary access to the selected resources. The verified individual write accepted an accessible named-workspace resource. Use PowerBI 147 when the request should address the resource with an explicit workspace ID.

## Limitations

The source selection excludes dashboards explicitly marked read-only. If the original is unavailable or ambiguous, identify the source workspace before cloning. Published copies may have different IDs even when their names match the originals.
