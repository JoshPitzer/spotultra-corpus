---
plane: PowerBI
spotultra_id: "145"
operation_id: Dashboards_GetTilesInGroup
capability: dashboards/dashboard-tiles/list-tiles
method: GET
path: /v1.0/myorg/groups/{groupId}/dashboards/{dashboardId}/tiles
host: api.powerbi.com
is_write: false
document: use-cases
---

# PowerBI 145 — Dashboards_GetTilesInGroup

## 1. Reviewing everything pinned to a team's shared dashboard

A workspace member wants a full inventory of what's on a dashboard shared across their team. Listing the tiles in that workspace's dashboard returns every tile's title, size, and the report or dataset it came from, in one call.

## 2. Finding a tile's ID on a workspace dashboard before acting on it

Before referencing a specific tile in an automation script, a developer needs the tile's ID from a dashboard that belongs to a shared workspace. Listing the tiles surfaces every tile's `id` alongside its title, making it easy to identify the right one.

## 3. Powering an embedded-analytics integration for a workspace

An application using a service principal profile needs to enumerate the tiles on a customer-facing dashboard housed in a specific workspace before rendering them. Listing the tiles for that workspace and dashboard returns the full set the integration needs to display.
