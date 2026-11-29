---
plane: PowerBI
spotultra_id: "69"
operation_id: Apps_GetTiles
capability: apps/installed-apps/list-tiles
method: GET
path: /v1.0/myorg/apps/{appId}/dashboards/{dashboardId}/tiles
host: api.powerbi.com
is_write: false
document: disambiguation
---

# PowerBI 69 — Apps_GetTiles

## Commonly confused with

### PowerBI 65 — Apps_GetApps

This id lists tiles on one dashboard; sibling 65 (list-apps) lists the installed apps themselves.

Choose PowerBI 65 when: you want the list of apps.
Choose this operation when: you already have an app id and a dashboard id and want the tiles on it.

### PowerBI 66 — Apps_GetApp

This id lists tiles on one dashboard; sibling 66 (get-app) retrieves the app's own metadata.

Choose PowerBI 66 when: you want the app's own record.
Choose this operation when: you want the tiles on a dashboard within the app.

### PowerBI 67 — Apps_GetDashboards

This id lists tiles on one dashboard; sibling 67 (list-dashboards) lists the dashboards in the app.

Choose PowerBI 67 when: you don't yet know the dashboard id and need the app's dashboard list.
Choose this operation when: you already have a dashboard id and want the tiles on it.

### PowerBI 68 — Apps_GetDashboard

This id lists the tiles on a dashboard; sibling 68 (get-dashboard) retrieves the dashboard's own record.

Choose PowerBI 68 when: you want the dashboard's own details, not its tiles.
Choose this operation when: you want the tiles placed on the dashboard.

### PowerBI 70 — Apps_GetTile

This id lists every tile on a dashboard; sibling 70 (get-tile) retrieves one specific tile by id.

Choose PowerBI 70 when: you already know the tile id and want just that one tile.
Choose this operation when: you don't yet know which tile you need and want the full list on the dashboard.

### PowerBI 71 — Apps_GetReports

This id lists the tiles on a dashboard; sibling 71 (list-reports) lists the reports contained inside the app.

Choose PowerBI 71 when: you want the app's reports, not the tiles on a dashboard.
Choose this operation when: you want the tiles on a specific dashboard.

### PowerBI 72 — Apps_GetReport

This id lists the tiles on a dashboard; sibling 72 (get-report) retrieves one specific report from inside the app.

Choose PowerBI 72 when: you want one specific report from the app.
Choose this operation when: you want the tiles pinned to a dashboard.
