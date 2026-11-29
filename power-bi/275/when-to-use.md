---
plane: PowerBI
spotultra_id: "275"
operation_id: Reports_GetReport
capability: reports/reports/get
method: GET
path: /v1.0/myorg/reports/{reportId}
host: api.powerbi.com
is_write: false
document: when-to-use
---

# PowerBI 275 — Reports_GetReport

## Use this when

- You need one specific report's properties from your own personal My Workspace, and your integration uses the classic Power BI REST API.
- You don't have (and don't need) a group/workspace ID because the report lives in My Workspace, not a named team workspace.
- You want a personal report's embed URL or dataset ID for use in your own application.
- You need to confirm a report you own directly in My Workspace still exists and is accessible.
- You have the report's ID in hand and just need that one report's current details from My Workspace.
