---
plane: PowerBI
spotultra_id: "71"
operation_id: Apps_GetReports
capability: apps/installed-apps/list-reports
method: GET
path: /v1.0/myorg/apps/{appId}/reports
host: api.powerbi.com
is_write: false
document: disambiguation
---

# PowerBI 71 — Apps_GetReports

## Commonly confused with

### PowerBI 65 — Apps_GetApps

This id lists reports inside one app; sibling 65 (list-apps) lists the installed apps themselves.

Choose PowerBI 65 when: you want the list of apps.
Choose this operation when: you already have an app id and want the reports published inside it.

### PowerBI 66 — Apps_GetApp

This id lists reports inside one app; sibling 66 (get-app) retrieves that app's own metadata.

Choose PowerBI 66 when: you want the app's own record.
Choose this operation when: you want the reports contained inside the app.

### PowerBI 67 — Apps_GetDashboards

This id lists the reports in an app; sibling 67 (list-dashboards) lists the dashboards in the same app.

Choose PowerBI 67 when: you want the app's dashboards, not its reports.
Choose this operation when: you want the reports, not the dashboards.

### PowerBI 68 — Apps_GetDashboard

This id lists the reports in an app; sibling 68 (get-dashboard) retrieves one specific dashboard within the app.

Choose PowerBI 68 when: you want one specific dashboard, not the app's reports.
Choose this operation when: you want the app's list of reports.

### PowerBI 69 — Apps_GetTiles

This id lists the reports in an app; sibling 69 (list-tiles) lists the tiles on one dashboard within the app.

Choose PowerBI 69 when: you want tiles on a dashboard, not the app's reports.
Choose this operation when: you want the app's list of reports.

### PowerBI 70 — Apps_GetTile

This id lists the reports in an app; sibling 70 (get-tile) retrieves one specific tile from a dashboard within the app.

Choose PowerBI 70 when: you want one specific tile, not a report.
Choose this operation when: you want the app's list of reports.

### PowerBI 72 — Apps_GetReport

This id lists every report in an app; sibling 72 (get-report) retrieves one specific report by id.

Choose PowerBI 72 when: you already know the report id and want just that one report.
Choose this operation when: you don't yet know which report you need and want the full list inside the app.
