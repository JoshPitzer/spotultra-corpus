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

This operation creates a new copy of a report that lives in the caller's own My workspace. The source report is identified by `reportId`; there is no `groupId` in the path because the source is always resolved against the caller's own My workspace. The new copy is given the name supplied in the request body and, by default, stays in My workspace, bound to the same dataset as the source. Microsoft documents these fields as deprecated: `users` in the response (documented as empty and to be removed; use power-bi/53 (`Reports_GetReportUsersAsAdmin`) or power-bi/61 (`WorkspaceInfo_PostWorkspaceInfo`) instead); `subscriptions` in the response (documented as empty and to be removed; use power-bi/52 (`Reports_GetReportSubscriptionsAsAdmin`) instead); `subscriptions[].users` in the response (to be removed in an upcoming release; use power-bi/52 (`Reports_GetReportSubscriptionsAsAdmin`) or power-bi/18 (`Dashboards_GetDashboardSubscriptionsAsAdmin`) instead).

Two optional parameters change this default: `targetWorkspaceId` places the clone in a different workspace instead of My workspace, and `targetModelId` binds the clone to a different dataset instead of the source report's dataset. If the resulting dataset relationship spans two different workspaces, or the dataset resides in My workspace relative to the clone, a shared dataset is created in the clone's workspace. A cloned report that had a live connection loses that connection and instead gets a direct binding to the target dataset.

## What it returns or changes

This is a write operation: it creates a brand-new report object as a copy of the source report in My workspace, leaving the source untouched. The response is `200 OK` with a `Report` object describing the newly created clone (fields such as `id`, `name`, `datasetId`, `webUrl`, `embedUrl`). The request body is `CloneReportRequest`: `name` (required), `targetModelId` (optional), `targetWorkspaceId` (optional).

## Who can call it and at what scope

The effect is scoped to a report in the caller's own My workspace. The caller must have Write permission on the source report, and Build permission on the target dataset if `targetModelId` is supplied. The documentation does not state service principal profile support for this My-workspace variant. The required scope is `Content.Create`.

## Limitations

None stated beyond the permission requirements above.
