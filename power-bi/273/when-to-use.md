---
plane: PowerBI
spotultra_id: "273"
operation_id: Reports_GetReports
capability: reports/reports/list
method: GET
path: /v1.0/myorg/reports
host: api.powerbi.com
is_write: false
document: when-to-use
---

# PowerBI 273 — Reports_GetReports

## Use this when

- You want to see every report in your own My Workspace without specifying any workspace ID.
- You need a listing that also includes reports that have been shared directly with you and reports from apps shared with you.
- Your integration already uses the classic Power BI REST API and needs a personal, caller-scoped report inventory rather than a team workspace's.
- You want each report's basic properties — name, ID, dataset ID, web URL, embed URL — for content in your personal workspace.
- You don't have (and don't need) a group/workspace ID because the target is always your own My Workspace.
