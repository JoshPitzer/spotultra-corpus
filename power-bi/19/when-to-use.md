---
plane: PowerBI
spotultra_id: "19"
operation_id: Dashboards_GetTilesAsAdmin
capability: tenant-inventory-audit/admin-dashboards/tiles
method: GET
path: /v1.0/myorg/admin/dashboards/{dashboardId}/tiles
host: api.powerbi.com
is_write: false
document: when-to-use
---

# PowerBI 19 — Dashboards_GetTilesAsAdmin

## Use this when

- You're a tenant administrator and already know a dashboard's ID, and need to see every tile it contains, anywhere in the tenant.
- You need to find which report a specific tile was pinned from, using the tile's `reportId`, without needing personal access to that dashboard.
- You want to confirm which tiles on a dashboard were built directly from a dataset (such as Q&A tiles) by checking for a `datasetId` without an accompanying `reportId`.
- You're documenting a dashboard's layout — how tiles are arranged by `rowSpan` and `colSpan` — for a dashboard anywhere in the organization.
- You need a tile's `embedUrl` or `embedData` for a dashboard you administer but do not personally have access to.
