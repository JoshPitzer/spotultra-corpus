---
plane: PowerBI
spotultra_id: "18"
operation_id: Dashboards_GetDashboardSubscriptionsAsAdmin
capability: tenant-inventory-audit/admin-dashboards/subscriptions
method: GET
path: /v1.0/myorg/admin/dashboards/{dashboardId}/subscriptions
host: api.powerbi.com
is_write: false
document: disambiguation
---

# PowerBI 18 — Dashboards_GetDashboardSubscriptionsAsAdmin

## Commonly confused with

### PowerBI 17 — Dashboards_GetDashboardsAsAdmin

This lists all dashboards in the tenant, not the subscriptions for one dashboard.

Choose PowerBI 17 when: you need the tenant-wide list of dashboards, not who is subscribed to any one of them.
Choose this operation when: you already know a dashboard's ID and need its subscription and subscriber details.

### PowerBI 19 — Dashboards_GetTilesAsAdmin

This lists the tiles within one specific dashboard, not who is subscribed to it.

Choose PowerBI 19 when: you already know a dashboard's ID and need the tiles it contains.
Choose this operation when: you already know a dashboard's ID and need its email subscriptions and subscribers.
