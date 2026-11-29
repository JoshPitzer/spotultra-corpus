---
plane: PowerBI
spotultra_id: "146"
operation_id: Dashboards_GetTileInGroup
capability: dashboards/dashboard-tiles/get-tile
method: GET
path: /v1.0/myorg/groups/{groupId}/dashboards/{dashboardId}/tiles/{tileId}
host: api.powerbi.com
is_write: false
document: use-cases
---

# PowerBI 146 — Dashboards_GetTileInGroup

## 1. Confirming a specific tile's details on a shared dashboard

A team member already has a tile ID from a previous call and wants to confirm that tile's current title and size on a workspace dashboard before embedding it in another application. Getting the tile by ID from that workspace returns exactly that tile's details without pulling the whole dashboard.

## 2. Checking a workspace tile's source report or dataset

A workspace admin wants to know whether a particular tile on a team dashboard was created from a report or a dataset before making changes to the underlying source. Getting the tile from the workspace returns its `reportId` and `datasetId` when applicable, answering the question directly.

## 3. Refreshing embed data for a single tile in an embedded app

An application using a service principal embeds one tile from a workspace dashboard in a customer-facing view and needs the latest `embedUrl` and `embedData` for that tile. Getting the tile by its ID from the workspace returns the current embed information for just that tile.
