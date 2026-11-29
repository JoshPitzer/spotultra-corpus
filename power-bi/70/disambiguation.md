---
plane: PowerBI
spotultra_id: "70"
operation_id: Apps_GetTile
capability: apps/installed-apps/get-tile
method: GET
path: /v1.0/myorg/apps/{appId}/dashboards/{dashboardId}/tiles/{tileId}
host: api.powerbi.com
is_write: false
document: disambiguation
---

# PowerBI 70 — Apps_GetTile

## Commonly confused with

### PowerBI 65 — Apps_GetApps

This id retrieves one specific tile by id; sibling 65 (list-apps) lists the installed apps themselves.

Choose PowerBI 65 when: you want the list of apps.
Choose this operation when: you already have an app id, dashboard id, and tile id and want that single tile.

### PowerBI 66 — Apps_GetApp

This id retrieves one specific tile; sibling 66 (get-app) retrieves the app's own metadata.

Choose PowerBI 66 when: you want the app's own record.
Choose this operation when: you want a specific tile inside the app.

### PowerBI 67 — Apps_GetDashboards

This id retrieves one specific tile; sibling 67 (list-dashboards) lists the dashboards in the app.

Choose PowerBI 67 when: you don't yet know the dashboard id.
Choose this operation when: you already have the dashboard id and a tile id and want that tile.

### PowerBI 68 — Apps_GetDashboard

This id retrieves one specific tile; sibling 68 (get-dashboard) retrieves the dashboard's own record.

Choose PowerBI 68 when: you want the dashboard's own details, not a tile on it.
Choose this operation when: you want one specific tile on the dashboard.

### PowerBI 69 — Apps_GetTiles

This id retrieves one specific tile by id; sibling 69 (list-tiles) lists every tile on the dashboard.

Choose PowerBI 69 when: you don't yet know the tile id and need the full list on the dashboard.
Choose this operation when: you already know the tile id and want just that one tile.

### PowerBI 71 — Apps_GetReports

This id retrieves one tile on a dashboard; sibling 71 (list-reports) lists the reports contained inside the app.

Choose PowerBI 71 when: you want the app's reports, not a tile on a dashboard.
Choose this operation when: you want one specific tile.

### PowerBI 72 — Apps_GetReport

This id retrieves one tile on a dashboard; sibling 72 (get-report) retrieves one specific report from inside the app.

Choose PowerBI 72 when: you want one specific report from the app.
Choose this operation when: you want one specific tile on a dashboard.
