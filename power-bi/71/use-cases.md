---
plane: PowerBI
spotultra_id: "71"
operation_id: Apps_GetReports
capability: apps/installed-apps/list-reports
method: GET
path: /v1.0/myorg/apps/{appId}/reports
host: api.powerbi.com
is_write: false
document: use-cases
---

# PowerBI 71 — Apps_GetReports

## 1. Populating a report picker for one app

A person has opened a specific Power BI app and wants to see every report published inside it so they can choose one to open. This operation returns the full report list for that app in one call.

## 2. Finding a report's id before requesting its own details

Someone wants one specific report's details but only has the app id, not the report id. Listing the app's reports surfaces the report ids needed for the next step.

## 3. Telling paginated reports apart from Power BI reports in an app

A person wants to know, across everything published inside an app, which reports are paginated reports versus standard Power BI reports. This operation returns the `reportType` for every report in the app.
