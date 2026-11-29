---
plane: PowerBI
spotultra_id: "146"
operation_id: Dashboards_GetTileInGroup
capability: dashboards/dashboard-tiles/get-tile
method: GET
path: /v1.0/myorg/groups/{groupId}/dashboards/{dashboardId}/tiles/{tileId}
host: api.powerbi.com
is_write: false
document: what-it-does
---

# PowerBI 146 — Dashboards_GetTileInGroup

## Operation

GET `/v1.0/myorg/groups/{groupId}/dashboards/{dashboardId}/tiles/{tileId}` — PowerBI plane, `api.powerbi.com`.

## What it does

This operation retrieves one specific tile, identified by its tile ID, from a dashboard that belongs to a named workspace (group), rather than the caller's own My workspace. It takes the workspace's ID, the dashboard's ID, and the tile's ID, and returns just that single tile's details — it does not return the full set of tiles on the dashboard, and it does not create, change, or remove anything. Supported tile types include tiles built from datasets and live tiles that embed an entire report page.

One limitation applies: if a report's visual title was edited before that visual was pinned to the dashboard as a tile, the edited title is not reflected in the result. To surface a corrected title, it has to be edited directly on the dashboard tile itself.

## What it returns or changes

On success, it returns a single `Tile` object with an `id` (the tile's ID), a `title` (its display name), `rowSpan` and `colSpan` (its size on the dashboard grid), and — when applicable — a `reportId` (present only for tiles created from a report) and a `datasetId` (present for tiles created from a report or built directly from a dataset, such as Q&A tiles). The tile also carries `embedUrl` and `embedData` for embedding it elsewhere. This is a read: nothing changes as a result of calling it, and it takes no optional parameters to alter what is returned.

## Who can call it and at what scope

This operation is workspace-scoped: it operates on a dashboard that belongs to a specific named workspace, not the caller's personal My workspace, so the caller needs access to that workspace to retrieve the tile. It requires the `Dashboard.ReadWrite.All` or `Dashboard.Read.All` delegated scope. It can also be called by a service principal profile, as documented for Power BI Embedded scenarios.

## Limitations

Titles that are edited in the report before the visual is added to the dashboard are not returned by this call; edit them directly in the dashboard for the edit to appear.
