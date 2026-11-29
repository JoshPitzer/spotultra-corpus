---
plane: PowerBI
spotultra_id: "70"
operation_id: Apps_GetTile
capability: apps/installed-apps/get-tile
method: GET
path: /v1.0/myorg/apps/{appId}/dashboards/{dashboardId}/tiles/{tileId}
host: api.powerbi.com
is_write: false
document: use-cases
---

# PowerBI 70 — Apps_GetTile

## 1. Fetching one tile's embed details after picking it from a list

A person has already listed a dashboard's tiles and picked one by its id. This operation fetches that single tile's embed URL and layout details directly.

## 2. Confirming a live report tile's source

Someone wants to know which report a specific tile displays, particularly a live tile that shows an entire report page, so they can open that report directly. Fetching the tile by id returns its `reportId`.

## 3. Refreshing one tile's embed data for re-rendering

A person embedding a single previously identified tile in another page wants its current `embedUrl` and `embedData` without re-listing every tile on the dashboard.
