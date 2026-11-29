---
plane: PowerBI
spotultra_id: "71"
operation_id: Apps_GetReports
capability: apps/installed-apps/list-reports
method: GET
path: /v1.0/myorg/apps/{appId}/reports
host: api.powerbi.com
is_write: false
document: when-to-use
---

# PowerBI 71 — Apps_GetReports

## Use this when

- You have an app's id and want every report published inside that app.
- You need each report's id inside an app before drilling into a specific report.
- You want to distinguish paginated reports from Power BI reports across everything published in an app.
- You want the web or embed URL for the reports in one app so you can display or link to them.
