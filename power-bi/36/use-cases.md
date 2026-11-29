---
plane: PowerBI
spotultra_id: "36"
operation_id: Reports_GetReportsInGroupAsAdmin
capability: tenant-inventory-audit/admin-group-contents/reports
method: GET
path: /v1.0/myorg/admin/groups/{groupId}/reports
host: api.powerbi.com
is_write: false
document: use-cases
---

# PowerBI 36 — Reports_GetReportsInGroupAsAdmin

## 1. Auditing a workspace's report inventory

A tenant administrator needs a complete list of reports in a particular workspace ahead of a governance review, without joining or being granted access to that workspace. This operation returns each report's ID, name, and dataset ID directly.

## 2. Distinguishing paginated reports from Power BI reports in a workspace

An administrator needs to know how many paginated reports versus interactive Power BI reports exist in a workspace for a licensing or capacity assessment. This operation returns the `reportType` field for every report, making that distinction available in one call.

## 3. Tracing app-published reports back to their originals

An administrator investigating a workspace that has been published as an app needs to match each app-facing report to its original report object. This operation returns `appId` and `originalReportObjectId` for reports that belong to an app, enabling that trace.
