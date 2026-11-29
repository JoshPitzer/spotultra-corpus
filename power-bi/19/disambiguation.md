---
plane: PowerBI
spotultra_id: "19"
operation_id: Dashboards_GetTilesAsAdmin
capability: tenant-inventory-audit/admin-dashboards/tiles
method: GET
path: /v1.0/myorg/admin/dashboards/{dashboardId}/tiles
host: api.powerbi.com
is_write: false
document: disambiguation
---

# PowerBI 19 — Dashboards_GetTilesAsAdmin

## Commonly confused with

### PowerBI 17 — Dashboards_GetDashboardsAsAdmin

This lists all dashboards in the tenant, not the tiles within one dashboard.

Choose PowerBI 17 when: you need the tenant-wide list of dashboards, not the tiles inside any one of them.
Choose this operation when: you already know a dashboard's ID and need the tiles it contains.

### PowerBI 18 — Dashboards_GetDashboardSubscriptionsAsAdmin

This lists who is subscribed to a dashboard, not its tiles.

Choose PowerBI 18 when: you already know a dashboard's ID and need its email subscriptions and subscribers.
Choose this operation when: you already know a dashboard's ID and need the tiles it contains.
