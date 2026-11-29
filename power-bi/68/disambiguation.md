---
plane: PowerBI
spotultra_id: "68"
operation_id: Apps_GetDashboard
capability: apps/installed-apps/get-dashboard
method: GET
path: /v1.0/myorg/apps/{appId}/dashboards/{dashboardId}
host: api.powerbi.com
is_write: false
document: disambiguation
---

# PowerBI 68 — Apps_GetDashboard

## Commonly confused with

### PowerBI 65 — Apps_GetApps

This id retrieves one dashboard by id; sibling 65 (list-apps) lists the installed apps themselves.

Choose PowerBI 65 when: you want the list of apps, not a dashboard inside one.
Choose this operation when: you already have an app id and a dashboard id and want that dashboard.

### PowerBI 66 — Apps_GetApp

This id retrieves one dashboard by id; sibling 66 (get-app) retrieves the app's own metadata.

Choose PowerBI 66 when: you want the app's own record, not a dashboard inside it.
Choose this operation when: you want one specific dashboard inside the app.

### PowerBI 67 — Apps_GetDashboards

This id retrieves one specific dashboard by id; sibling 67 (list-dashboards) lists every dashboard in the app.

Choose PowerBI 67 when: you don't yet know the dashboard id and need the full list inside the app.
Choose this operation when: you already know the dashboard id and want just that one.

### PowerBI 69 — Apps_GetTiles

This id retrieves one dashboard's own details; sibling 69 (list-tiles) lists the tiles on that dashboard.

Choose PowerBI 69 when: you want the tiles on the dashboard, not the dashboard's own record.
Choose this operation when: you want the dashboard's own details, not its tiles.

### PowerBI 70 — Apps_GetTile

This id retrieves one dashboard's own details; sibling 70 (get-tile) retrieves one specific tile from that dashboard.

Choose PowerBI 70 when: you already have a tile id and want that single tile.
Choose this operation when: you want the dashboard's own details, not a tile on it.

### PowerBI 71 — Apps_GetReports

This id retrieves one dashboard within an app; sibling 71 (list-reports) lists the reports contained inside the same app.

Choose PowerBI 71 when: you want the reports published inside the app.
Choose this operation when: you want one specific dashboard, not the app's reports.

### PowerBI 72 — Apps_GetReport

This id retrieves one dashboard within an app; sibling 72 (get-report) retrieves one specific report from inside the app.

Choose PowerBI 72 when: you want one specific report from the app.
Choose this operation when: you want one specific dashboard, not a report.
