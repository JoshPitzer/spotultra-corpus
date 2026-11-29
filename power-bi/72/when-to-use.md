---
plane: PowerBI
spotultra_id: "72"
operation_id: Apps_GetReport
capability: apps/installed-apps/get-report
method: GET
path: /v1.0/myorg/apps/{appId}/reports/{reportId}
host: api.powerbi.com
is_write: false
document: when-to-use
---

# PowerBI 72 — Apps_GetReport

## Use this when

- You already have an app id and a report id and want that report's name, dataset, or URLs.
- You want to refresh one report's details without re-listing every report in the app.
- You need the embed or web URL for one specific report you've already identified.
- You want to confirm whether a specific report is a paginated report or a standard Power BI report.
