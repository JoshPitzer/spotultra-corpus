---
plane: PowerBI
spotultra_id: "198"
operation_id: Reports_GetReportsInGroup
capability: reports/reports/list
method: GET
path: /v1.0/myorg/groups/{groupId}/reports
host: api.powerbi.com
is_write: false
document: when-to-use
---

# PowerBI 198 — Reports_GetReportsInGroup

## Use this when

- You need to see every report in a specific, named Power BI workspace (group), and your integration already uses the classic Power BI REST API.
- You're calling on behalf of an app using a service principal profile and need the reports belonging to a particular workspace.
- You want each report's basic properties — name, ID, dataset ID, web URL, embed URL — for reports living in a shared team workspace.
- You need to distinguish paginated (RDL) reports from Power BI reports in a workspace listing, understanding that paginated reports won't show a dataset ID.
- You already know the workspace's ID and want its full report listing in one call.
