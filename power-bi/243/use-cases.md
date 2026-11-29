---
plane: PowerBI
spotultra_id: "243"
operation_id: Scorecards_(Preview)_GetScorecardByReportId
capability: scorecards-goals/scorecards/get-by-report-id
method: GET
path: /v1.0/myorg/groups/{groupId}/scorecards/GetScorecardByReportId(reportId={reportId})
host: api.powerbi.com
is_write: false
document: use-cases
---

# PowerBI 243 — Scorecards_(Preview)_GetScorecardByReportId

## 1. Jumping from a report view to its scorecard

Someone viewing a Power BI report that happens to be the internal report backing a scorecard wants to open that scorecard directly, starting only from the report's id.

## 2. Finding a scorecard when only the report id was recorded

An integration stored a report id as a reference to a goal-tracking scorecard but never recorded the scorecard's own id, so it uses the report id to look up the scorecard when needed.

## 3. Loading a scorecard's goals starting from a report reference

An application that tracks which report is tied to which scorecard wants to retrieve the scorecard along with its goals, goal values, and aggregations in one call, using only the report id it already has on hand.
