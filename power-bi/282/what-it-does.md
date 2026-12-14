---
plane: PowerBI
spotultra_id: "282"
operation_id: Reports_UpdateReportContent
capability: reports/report-lineage/update-report-content
method: POST
path: /v1.0/myorg/reports/{reportId}/UpdateReportContent
host: api.powerbi.com
is_write: true
document: what-it-does
---

# PowerBI 282 — Reports_UpdateReportContent

## Operation

POST `/v1.0/myorg/reports/{reportId}/UpdateReportContent` — PowerBI plane, `api.powerbi.com`.

## What it does

Replaces the content of the target report identified by report ID using an existing source report specified in the body. The target retains its identity. The individual route omits a workspace parameter. Although the published description refers to My Workspace, an independent actual write also succeeded for a resource whose named-workspace ownership was verified separately. Caller permissions still apply; this does not establish arbitrary cross-workspace access.

Microsoft documents these fields as deprecated: `users` in the response (documented as empty and to be removed; use power-bi/53 (`Reports_GetReportUsersAsAdmin`) or power-bi/61 (`WorkspaceInfo_PostWorkspaceInfo`) instead); `subscriptions` in the response (documented as empty and to be removed; use power-bi/52 (`Reports_GetReportSubscriptionsAsAdmin`) instead); `subscriptions[].users` in the response (to be removed in an upcoming release; use power-bi/52 (`Reports_GetReportSubscriptionsAsAdmin`) or power-bi/18 (`Dashboards_GetDashboardSubscriptionsAsAdmin`) instead).

## What it returns or changes

This is a write operation. It overwrites the target report's content in place using the named source report's content. The request body is `UpdateReportContentRequest`: `sourceType` (required, `ExistingReport`) and `sourceReport` (required, `{ sourceReportId, sourceWorkspaceId }`). The response is `200 OK` with a `Report` object describing the updated target report.

## Who can call it and at what scope

Requires `Report.ReadWrite.All` and the necessary access to the selected resources. The verified individual write accepted an accessible named-workspace resource. Use PowerBI 210 when the request should address the resource with an explicit workspace ID.

## Limitations

None stated.
