---
plane: PowerBI
spotultra_id: "67"
operation_id: Apps_GetDashboards
capability: apps/installed-apps/list-dashboards
method: GET
path: /v1.0/myorg/apps/{appId}/dashboards
host: api.powerbi.com
is_write: false
document: disambiguation
---

# PowerBI 67 — Apps_GetDashboards

## Commonly confused with

### PowerBI 65 — Apps_GetApps

This id lists dashboards inside one app; sibling 65 (list-apps) lists the installed apps themselves.

Choose PowerBI 65 when: you want the list of apps, not the dashboards inside one.
Choose this operation when: you already have an app id and want the dashboards published inside it.

### PowerBI 66 — Apps_GetApp

This id lists dashboards inside one app; sibling 66 (get-app) retrieves that app's own metadata.

Choose PowerBI 66 when: you want the app's own record — name, publisher, description.
Choose this operation when: you want the dashboards contained inside the app, not the app's own metadata.

### PowerBI 68 — Apps_GetDashboard

This id lists every dashboard in an app; sibling 68 (get-dashboard) retrieves one specific dashboard by id.

Choose PowerBI 68 when: you already know the dashboard id and want just that one dashboard's details.
Choose this operation when: you don't yet know which dashboard you need and want the full list inside the app.

### PowerBI 69 — Apps_GetTiles

This id lists the dashboards in an app; sibling 69 (list-tiles) lists the tiles on one specific dashboard within an app.

Choose PowerBI 69 when: you already have a dashboard id and want the tiles on it.
Choose this operation when: you want the list of dashboards, not the tiles inside one.

### PowerBI 70 — Apps_GetTile

This id lists the dashboards in an app; sibling 70 (get-tile) retrieves one specific tile from one dashboard within an app.

Choose PowerBI 70 when: you already have a dashboard id and a tile id and want that single tile.
Choose this operation when: you want the list of dashboards, not a tile inside one.

### PowerBI 71 — Apps_GetReports

This id lists the dashboards in an app; sibling 71 (list-reports) lists the reports contained inside the same app.

Choose PowerBI 71 when: you want the reports published inside the app, not its dashboards.
Choose this operation when: you want the dashboards, not the reports.

### PowerBI 72 — Apps_GetReport

This id lists the dashboards in an app; sibling 72 (get-report) retrieves one specific report from inside the app.

Choose PowerBI 72 when: you want one specific report from the app.
Choose this operation when: you want the app's dashboards, not a report.
