---
plane: PowerBI
spotultra_id: "210"
operation_id: Reports_UpdateReportContentInGroup
capability: reports/report-lineage/update-report-content
method: POST
path: /v1.0/myorg/groups/{groupId}/reports/{reportId}/UpdateReportContent
host: api.powerbi.com
is_write: true
document: what-it-does
---

# PowerBI 210 — Reports_UpdateReportContentInGroup

## Operation

POST `/v1.0/myorg/groups/{groupId}/reports/{reportId}/UpdateReportContent` — PowerBI plane, `api.powerbi.com`.

## What it does

This operation overwrites the visual content of a target report, identified by `reportId` in the group workspace identified by `groupId`, with the content copied from a different, existing source report. The source is specified in the request body as `sourceReport`, giving the source report's ID (`sourceReportId`) and, optionally, the workspace the source report lives in (`sourceWorkspaceId`). The `sourceType` field is required and its only defined value is `ExistingReport`, confirming the content always comes from another already-existing report rather than any other kind of source. Microsoft documents these fields as deprecated: `users` in the response (documented as empty and to be removed; use power-bi/53 (`Reports_GetReportUsersAsAdmin`) or power-bi/61 (`WorkspaceInfo_PostWorkspaceInfo`) instead); `subscriptions` in the response (documented as empty and to be removed; use power-bi/52 (`Reports_GetReportSubscriptionsAsAdmin`) instead); `subscriptions[].users` in the response (to be removed in an upcoming release; use power-bi/52 (`Reports_GetReportSubscriptionsAsAdmin`) or power-bi/18 (`Dashboards_GetDashboardSubscriptionsAsAdmin`) instead).

The target report keeps its own identity, ID, and URL — only its visual content is replaced with what the source report contains. This does not create a new report (unlike a clone) and does not change what dataset the target report is bound to beyond whatever the copied content implies.

## What it returns or changes

This is a write operation. It overwrites the target report's content in place using the named source report's content. The request body is `UpdateReportContentRequest`: `sourceType` (required, `ExistingReport`) and `sourceReport` (required, `{ sourceReportId, sourceWorkspaceId }`). The response is `200 OK` with a `Report` object describing the updated target report.

## Who can call it and at what scope

The effect is scoped to a single target report inside the specific group workspace named by `groupId`; the source report referenced in the body can live in a different workspace via `sourceWorkspaceId`. This call can be made by a service principal profile. The required scope is `Report.ReadWrite.All`.

## Limitations

None stated.
