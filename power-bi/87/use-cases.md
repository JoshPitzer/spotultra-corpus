---
plane: PowerBI
spotultra_id: "87"
operation_id: Dashboards_GetTile
capability: dashboards/dashboard-tiles/get-tile
method: GET
path: /v1.0/myorg/dashboards/{dashboardId}/tiles/{tileId}
host: api.powerbi.com
is_write: false
document: use-cases
---

# PowerBI 87 — Dashboards_GetTile

## 1. Confirming a specific tile's details before referencing it

A developer already has a tile ID from a previous call and wants to confirm the tile's current title and size before embedding it in another application. Getting the tile by ID returns exactly that tile's details without pulling the whole dashboard.

## 2. Checking a tile's source report or dataset

A user wants to know whether a particular tile on their My workspace dashboard was created from a report or a dataset before making changes to the underlying source. Getting the tile returns its `reportId` and `datasetId` when applicable, answering the question directly.

## 3. Refreshing embed data for a single tile

An application embeds one tile from a user's personal dashboard and needs the latest `embedUrl` and `embedData` for that tile. Getting the tile by its ID returns the current embed information for just that tile.
