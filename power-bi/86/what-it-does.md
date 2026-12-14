---
plane: PowerBI
spotultra_id: "86"
operation_id: Dashboards_GetTiles
capability: dashboards/dashboard-tiles/list-tiles
method: GET
path: /v1.0/myorg/dashboards/{dashboardId}/tiles
host: api.powerbi.com
is_write: false
document: what-it-does
---

# PowerBI 86 — Dashboards_GetTiles

## Operation

GET `/v1.0/myorg/dashboards/{dashboardId}/tiles` — PowerBI plane, `api.powerbi.com`.

## What it does

Lists the tiles of a dashboard by dashboard ID. The request does not take a workspace ID. Although the published route description refers to My Workspace, independent live verification also accepted a resource whose ownership was verified in an accessible named workspace. This observed support depends on the caller having the necessary access; it does not establish access to arbitrary workspaces.

## What it returns or changes

On success, it returns a `Tiles` object with a `value` array of `Tile` entries. Each tile entry carries an `id` (the tile's ID), a `title` (its display name), `rowSpan` and `colSpan` (its size on the dashboard grid), and — when applicable — a `reportId` (present only for tiles created from a report) and a `datasetId` (present for tiles created from a report or built directly from a dataset, such as Q&A tiles). Tiles also carry `embedUrl` and `embedData` for embedding the tile elsewhere. This is a read: nothing changes as a result of calling it, and it takes no optional parameters to alter what is returned.

## Who can call it and at what scope

Targets the resource identified in the request. The observed individual route accepted an accessible named-workspace resource as well as its documented personal-workspace use. Requires the delegated permissions documented for this operation: `Dashboard.Read.All or Dashboard.ReadWrite.All`. Use PowerBI 145 to address the resource within an explicit named workspace. No broader access entitlement follows from omitting the workspace ID.

## Limitations

Titles that are edited in the report before the visual is added to the dashboard are not returned by this call; edit them directly in the dashboard for the edit to appear.
