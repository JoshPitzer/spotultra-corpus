---
plane: PowerBI
spotultra_id: "147"
operation_id: Dashboards_CloneTileInGroup
capability: dashboards/dashboard-tiles/clone-tile
method: POST
path: /v1.0/myorg/groups/{groupId}/dashboards/{dashboardId}/tiles/{tileId}/Clone
host: api.powerbi.com
is_write: true
document: use-cases
---

# PowerBI 147 — Dashboards_CloneTileInGroup

## 1. Copying a tile between two team dashboards

A workspace admin wants a tile that already exists on one team dashboard to also appear on a second dashboard in the same workspace. Cloning the tile with the second dashboard's ID as `targetDashboardId` creates the duplicate there.

## 2. Rolling a workspace's tile out to another department's workspace

A team wants to share a useful tile from their workspace dashboard with another department's workspace. Cloning the tile with a `targetWorkspaceId` for the other workspace and a `targetDashboardId` there creates a matching tile in that department's dashboard.

## 3. Rebinding a cloned workspace tile to a different dataset

A workspace admin wants to copy a tile's layout and visual type from one dashboard to another but point the clone at a different dataset. Cloning the tile with a `targetModelId` set rebinds the new tile to that different dataset.
