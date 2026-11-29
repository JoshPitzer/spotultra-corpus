---
plane: PowerBI
spotultra_id: "72"
operation_id: Apps_GetReport
capability: apps/installed-apps/get-report
method: GET
path: /v1.0/myorg/apps/{appId}/reports/{reportId}
host: api.powerbi.com
is_write: false
document: use-cases
---

# PowerBI 72 — Apps_GetReport

## 1. Opening one report's details after picking it from a list

A person has already listed an app's reports and picked one by its id. This operation fetches that single report's name and URLs directly.

## 2. Refreshing a saved report's embed link

Someone stored a report id and app id earlier and now wants the current embed URL to display the report again, without re-listing every report in the app.

## 3. Checking whether one report is paginated

A person wants to know if a specific report they already identified is a paginated report or a standard Power BI report before deciding how to render it. Fetching that one report returns its `reportType` directly.
