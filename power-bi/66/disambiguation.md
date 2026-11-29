---
plane: PowerBI
spotultra_id: "66"
operation_id: Apps_GetApp
capability: apps/installed-apps/get-app
method: GET
path: /v1.0/myorg/apps/{appId}
host: api.powerbi.com
is_write: false
document: disambiguation
---

# PowerBI 66 — Apps_GetApp

## Commonly confused with

### PowerBI 65 — Apps_GetApps

This id returns one specific installed app by id; sibling 65 (list-apps) returns the caller's whole installed-apps collection.

Choose PowerBI 65 when: you don't yet know which apps are installed and need the full list.
Choose this operation when: you already have a specific app id and want just that app's details.

### PowerBI 67 — Apps_GetDashboards

This id returns one app's own metadata; sibling 67 (list-dashboards) lists the dashboards contained inside that app.

Choose PowerBI 67 when: you have an app id and want the dashboards published inside it.
Choose this operation when: you want the app's own record, not its contents.

### PowerBI 68 — Apps_GetDashboard

This id returns one app's own metadata; sibling 68 (get-dashboard) retrieves one specific dashboard from within an app.

Choose PowerBI 68 when: you have an app id and a dashboard id and want that dashboard's details.
Choose this operation when: you want the app's own record, not a dashboard inside it.

### PowerBI 69 — Apps_GetTiles

This id returns one app's own metadata; sibling 69 (list-tiles) lists the tiles on one dashboard within an app.

Choose PowerBI 69 when: you have an app id and a dashboard id and want the tiles on that dashboard.
Choose this operation when: you want the app's own record, not tiles inside it.

### PowerBI 70 — Apps_GetTile

This id returns one app's own metadata; sibling 70 (get-tile) retrieves one specific tile from a dashboard within an app.

Choose PowerBI 70 when: you have an app id, dashboard id, and tile id and want that tile's details.
Choose this operation when: you want the app's own record, not a tile inside it.

### PowerBI 71 — Apps_GetReports

This id returns one app's own metadata; sibling 71 (list-reports) lists the reports contained inside that app.

Choose PowerBI 71 when: you have an app id and want the reports published inside it.
Choose this operation when: you want the app's own record, not the reports inside it.

### PowerBI 72 — Apps_GetReport

This id returns one app's own metadata; sibling 72 (get-report) retrieves one specific report from within an app.

Choose PowerBI 72 when: you have an app id and a report id and want that report's details.
Choose this operation when: you want the app's own record, not a report inside it.
