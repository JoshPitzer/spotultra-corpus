---
plane: PowerBI
spotultra_id: "276"
operation_id: Reports_CloneReport
capability: reports/report-lineage/clone
method: POST
path: /v1.0/myorg/reports/{reportId}/Clone
host: api.powerbi.com
is_write: true
document: what-it-does
---

# PowerBI 276 — Reports_CloneReport

## Operation

POST `/v1.0/myorg/reports/{reportId}/Clone` — PowerBI plane, `api.powerbi.com`.

## What it does

Creates a new report copy from the report identified by report ID. The request names the new copy and can specify its destination workspace and target model. A paginated report is copied too, with its RDL and its data source. The individual route omits a workspace parameter. Although the published description refers to My Workspace, an independent actual write also succeeded for a resource whose named-workspace ownership was verified separately. Caller permissions still apply; this does not establish arbitrary cross-workspace access.

Microsoft documents these fields as deprecated: `users` in the response (documented as empty and to be removed; use power-bi/53 (`Reports_GetReportUsersAsAdmin`) or power-bi/61 (`WorkspaceInfo_PostWorkspaceInfo`) instead); `subscriptions` in the response (documented as empty and to be removed; use power-bi/52 (`Reports_GetReportSubscriptionsAsAdmin`) instead); `subscriptions[].users` in the response (to be removed in an upcoming release; use power-bi/52 (`Reports_GetReportSubscriptionsAsAdmin`) or power-bi/18 (`Dashboards_GetDashboardSubscriptionsAsAdmin`) instead).

Two optional parameters change this default: `targetWorkspaceId` places the clone in a different workspace instead of the source workspace, and `targetModelId` binds the clone to a different dataset instead of the source report's dataset. If the resulting dataset relationship spans two different workspaces, or the dataset resides in My workspace relative to the clone, a shared dataset is created in the clone's workspace. A cloned report that had a live connection loses that connection and instead gets a direct binding to the target dataset.

## What it returns or changes

This is a write operation: it creates a brand-new report object as a copy of the selected source report in the requested destination, leaving the source untouched. The response is `200 OK` with a `Report` object describing the newly created clone (fields such as `id`, `name`, `datasetId`, `webUrl`, `embedUrl`). The request body is `CloneReportRequest`: `name` (required), `targetModelId` (optional), `targetWorkspaceId` (optional).

## Who can call it and at what scope

Requires `Content.Create` and the necessary access to the selected resources. The caller needs Write permission on the source report and Build permission on a separately specified target model. The verified individual write accepted an accessible named-workspace resource. Use PowerBI 202 when the request should address the resource with an explicit workspace ID.

## Limitations

None stated beyond the permission requirements above.
