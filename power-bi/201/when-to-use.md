---
plane: PowerBI
spotultra_id: "201"
operation_id: Reports_GetReportInGroup
capability: reports/reports/get
method: GET
path: /v1.0/myorg/groups/{groupId}/reports/{reportId}
host: api.powerbi.com
is_write: false
document: when-to-use
---

# PowerBI 201 — Reports_GetReportInGroup

## Use this when

- You already know which report, in which named Power BI group, you need details for, and your integration uses the classic Power BI REST API.
- You're calling on behalf of an app using a service principal profile and need one report's properties from a team workspace it has access to.
- You want a report's embed URL or dataset ID from a specific named group for an embedded analytics scenario.
- You need to confirm a specific report in a shared group still exists and is accessible before referencing it.
- You have the group ID and report ID in hand and just need that one report's current details.
