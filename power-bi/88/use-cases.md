---
plane: PowerBI
spotultra_id: "88"
operation_id: Dashboards_CloneTile
capability: dashboards/dashboard-tiles/clone-tile
method: POST
path: /v1.0/myorg/dashboards/{dashboardId}/tiles/{tileId}/Clone
host: api.powerbi.com
is_write: true
document: use-cases
---

# PowerBI 88 — Dashboards_CloneTile

## 1. Sharing a personal tile onto a team dashboard

A user built a useful tile on their My workspace dashboard and wants the same visual on a dashboard shared with their team. Cloning the tile with a `targetWorkspaceId` and `targetDashboardId` for the team's dashboard creates a matching tile there.

## 2. Reusing a tile across two personal dashboards

A user wants the same tile to appear on two different dashboards in their own My workspace without rebuilding it. Cloning the tile with the second dashboard's ID as `targetDashboardId` creates the duplicate in place.

## 3. Rebinding a cloned tile to a different report

A user wants to copy a tile's layout and visual type onto another dashboard but point the clone at a newer version of the underlying report. Cloning the tile with a `targetReportId` set rebinds the new tile to that different report.
