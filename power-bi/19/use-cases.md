---
plane: PowerBI
spotultra_id: "19"
operation_id: Dashboards_GetTilesAsAdmin
capability: tenant-inventory-audit/admin-dashboards/tiles
method: GET
path: /v1.0/myorg/admin/dashboards/{dashboardId}/tiles
host: api.powerbi.com
is_write: false
document: use-cases
---

# PowerBI 19 — Dashboards_GetTilesAsAdmin

## 1. Tracing a tile back to its source report

A Fabric administrator is investigating a dashboard tile showing unexpected data and needs to know which report it was pinned from. This operation returns the tile's `reportId`, letting the administrator trace it back without needing personal access to the dashboard.

## 2. Inventorying dashboard content for a governance review

An administrator building a content inventory needs to know exactly which tiles make up a given dashboard in the tenant. This operation returns the full tile list for that dashboard, including each tile's title and layout.

## 3. Identifying Q&A tiles across an administered dashboard

An administrator wants to find tiles on a dashboard that were created directly from a dataset rather than pinned from a report. Calling this operation surfaces each tile's `datasetId` and whether a `reportId` is present, distinguishing dataset-built tiles from report-pinned ones.
