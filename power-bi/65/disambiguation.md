---
plane: PowerBI
spotultra_id: "65"
operation_id: Apps_GetApps
capability: apps/installed-apps/list-apps
method: GET
path: /v1.0/myorg/apps
host: api.powerbi.com
is_write: false
document: disambiguation
---

# PowerBI 65 — Apps_GetApps

## Commonly confused with

### PowerBI 66 — Apps_GetApp

This id returns the caller's whole installed-apps collection; sibling 66 (get-app) returns one installed app's metadata for a single already-known app id.

Choose PowerBI 66 when: you already have a specific app id and want that one app's details.
Choose this operation when: you don't yet know which apps are installed and need the full list.

### PowerBI 67 — Apps_GetDashboards

This id lists the installed apps themselves; sibling 67 (list-dashboards) lists the dashboards contained inside one specific installed app.

Choose PowerBI 67 when: you already have an app id and want the dashboards published inside that app.
Choose this operation when: you want the list of apps, not the content inside any one of them.

### PowerBI 68 — Apps_GetDashboard

This id lists installed apps; sibling 68 (get-dashboard) retrieves one specific dashboard from within one specific installed app.

Choose PowerBI 68 when: you already have an app id and a dashboard id and want that single dashboard's details.
Choose this operation when: you want the list of apps, not a dashboard inside one.

### PowerBI 69 — Apps_GetTiles

This id lists installed apps; sibling 69 (list-tiles) lists the tiles on one dashboard within one installed app.

Choose PowerBI 69 when: you already have an app id and a dashboard id and want the tiles on that dashboard.
Choose this operation when: you want the list of apps, not tiles inside one.

### PowerBI 70 — Apps_GetTile

This id lists installed apps; sibling 70 (get-tile) retrieves one specific tile from one dashboard within one installed app.

Choose PowerBI 70 when: you already have an app id, dashboard id, and tile id and want that single tile's details.
Choose this operation when: you want the list of apps, not a tile inside one.

### PowerBI 71 — Apps_GetReports

This id lists installed apps; sibling 71 (list-reports) lists the reports contained inside one installed app.

Choose PowerBI 71 when: you already have an app id and want the reports published inside that app.
Choose this operation when: you want the list of apps, not the reports inside one.

### PowerBI 72 — Apps_GetReport

This id lists installed apps; sibling 72 (get-report) retrieves one specific report from within one installed app.

Choose PowerBI 72 when: you already have an app id and a report id and want that single report's details.
Choose this operation when: you want the list of apps, not a report inside one.
