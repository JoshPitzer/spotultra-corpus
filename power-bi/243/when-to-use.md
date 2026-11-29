---
plane: PowerBI
spotultra_id: "243"
operation_id: Scorecards_(Preview)_GetScorecardByReportId
capability: scorecards-goals/scorecards/get-by-report-id
method: GET
path: /v1.0/myorg/groups/{groupId}/scorecards/GetScorecardByReportId(reportId={reportId})
host: api.powerbi.com
is_write: false
document: when-to-use
---

# PowerBI 243 — Scorecards_(Preview)_GetScorecardByReportId

## Use this when

- You know the id of a Power BI report but not the id of the scorecard built on it, and you need to find that scorecard.
- You're navigating from a report's context (for example, a report a user is currently viewing) to the scorecard behind it.
- You want a scorecard's goals, goal values, and aggregations returned inline, starting only from the report id.
- You need to confirm that a particular internal report is indeed backed by a scorecard, and see that scorecard's details.
