---
plane: PowerBI
spotultra_id: "17"
operation_id: Dashboards_GetDashboardsAsAdmin
capability: tenant-inventory-audit/admin-dashboards/list
method: GET
path: /v1.0/myorg/admin/dashboards
host: api.powerbi.com
is_write: false
document: disambiguation
---

# PowerBI 17 — Dashboards_GetDashboardsAsAdmin

## Commonly confused with

### PowerBI 18 — Dashboards_GetDashboardSubscriptionsAsAdmin

This lists the email subscriptions and subscriber details for one specific dashboard, not the tenant's dashboard inventory.

Choose PowerBI 18 when: you already know a dashboard's ID and need to see who is subscribed to it.
Choose this operation when: you need the list of all dashboards in the tenant.

### PowerBI 19 — Dashboards_GetTilesAsAdmin

This lists the tiles within one specific dashboard, not the tenant's dashboard inventory.

Choose PowerBI 19 when: you already know a dashboard's ID and need the tiles it contains.
Choose this operation when: you need the list of all dashboards in the tenant (optionally with tiles inlined via `$expand=tiles`).
