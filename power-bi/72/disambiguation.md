---
plane: PowerBI
spotultra_id: "72"
operation_id: Apps_GetReport
capability: apps/installed-apps/get-report
method: GET
path: /v1.0/myorg/apps/{appId}/reports/{reportId}
host: api.powerbi.com
is_write: false
document: disambiguation
---

# PowerBI 72 — Apps_GetReport

## Commonly confused with

### PowerBI 65 — Apps_GetApps

This id retrieves one report by id; sibling 65 (list-apps) lists the installed apps themselves.

Choose PowerBI 65 when: you want the list of apps.
Choose this operation when: you already have an app id and a report id and want that report.

### PowerBI 66 — Apps_GetApp

This id retrieves one report by id; sibling 66 (get-app) retrieves the app's own metadata.

Choose PowerBI 66 when: you want the app's own record.
Choose this operation when: you want one specific report inside the app.

### PowerBI 67 — Apps_GetDashboards

This id retrieves one report; sibling 67 (list-dashboards) lists the dashboards in the app.

Choose PowerBI 67 when: you want the app's dashboards, not a report.
Choose this operation when: you want one specific report.

### PowerBI 68 — Apps_GetDashboard

This id retrieves one report; sibling 68 (get-dashboard) retrieves one specific dashboard within the app.

Choose PowerBI 68 when: you want one specific dashboard, not a report.
Choose this operation when: you want one specific report.

### PowerBI 69 — Apps_GetTiles

This id retrieves one report; sibling 69 (list-tiles) lists the tiles on one dashboard within the app.

Choose PowerBI 69 when: you want tiles on a dashboard, not a report.
Choose this operation when: you want one specific report.

### PowerBI 70 — Apps_GetTile

This id retrieves one report; sibling 70 (get-tile) retrieves one specific tile from a dashboard within the app.

Choose PowerBI 70 when: you want one specific tile, not a report.
Choose this operation when: you want one specific report.

### PowerBI 71 — Apps_GetReports

This id retrieves one specific report by id; sibling 71 (list-reports) lists every report in the app.

Choose PowerBI 71 when: you don't yet know the report id and need the full list inside the app.
Choose this operation when: you already know the report id and want just that one report.
